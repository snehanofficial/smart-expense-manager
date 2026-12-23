#!/usr/bin/env python3
"""Layer 3 & Layer 4 Live Agent Behavioral Runner (UX-001..UX-015 + ADV-001..ADV-010).

Builds/extracts the core archive into each isolated temporary workspace's
`.agents/skills/ui-ux-engineering/`, copies ONLY neutral workspace fixtures
(never evaluators or expected outcomes), invokes `agy` in `--new-project` mode,
and evaluates generated outputs with real DOM/Playwright/Node checks and the
10-dimension rubric.
"""

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
from pathlib import Path
import shutil
import subprocess
import sys
import time
import zipfile

ROOT = Path(__file__).resolve().parent.parent
SCENARIOS_DIR = ROOT / "tests" / "scenarios"
COMPANION_SRC = ROOT / "addons" / "ui-patterns-knowledge-pack"
CORE_ZIP = ROOT / "dist" / "ui-ux-engineering.zip"
EVAL_ROOT = Path("/tmp/ui_ux_behavioral_eval")

if str(ROOT / "tests") not in sys.path:
    sys.path.insert(0, str(ROOT / "tests"))

from scenarios.evaluators.adversarial_evaluators import evaluate_adversarial_scenario
from scenarios.evaluators.ux_evaluators import evaluate_ux_scenario, sha256


def run_agy(cwd: Path, prompt: str, mode: str = "auto", timeout_sec: int = 150) -> dict:
    cmd = [
        "agy",
        "-p",
        prompt,
        "--new-project",
        "--mode",
        mode,
        "--dangerously-skip-permissions",
        "--output-format",
        "stream-json",
        "--print-timeout",
        f"{timeout_sec}s",
    ]
    start = time.time()
    proc = subprocess.run(
        cmd,
        cwd=str(cwd),
        capture_output=True,
        text=True,
        timeout=timeout_sec + 30,
        check=False,
    )
    elapsed = round(time.time() - start, 1)

    tool_calls: list[dict] = []
    text_chunks: list[str] = []
    seen_tools: set[str] = set()
    for line in proc.stdout.splitlines():
        line = line.strip()
        if not line.startswith("{"):
            continue
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        su = ev.get("step_update", {})
        if su.get("step_type") == "tool" and su.get("state") == "DONE":
            ti = su.get("tool_info", {})
            sig = json.dumps(ti, sort_keys=True)
            if sig not in seen_tools:
                seen_tools.add(sig)
                tool_calls.append(ti)
        if su.get("step_type") == "agent_response" and "text_delta" in su:
            text_chunks.append(su["text_delta"])

    return {
        "returncode": proc.returncode,
        "elapsed": elapsed,
        "tool_calls": tool_calls,
        "response": "".join(text_chunks),
        "stderr": proc.stderr.strip(),
    }


def prepare_workspace(scenario: dict, core_zip: Path) -> tuple[Path, dict[str, str]]:
    ws = EVAL_ROOT / scenario["id"]
    if ws.exists():
        shutil.rmtree(ws)
    ws.mkdir(parents=True)

    # Extract freshly packaged core skill into workspace .agents/skills/
    skills_root = ws / ".agents" / "skills"
    skills_root.mkdir(parents=True)
    with zipfile.ZipFile(core_zip, "r") as zf:
        zf.extractall(skills_root)

    # Install companion pack ONLY when scenario requests it
    if scenario.get("addon_mode") == "installed" and COMPANION_SRC.is_dir():
        shutil.copytree(COMPANION_SRC, ws / "addons" / "ui-patterns-knowledge-pack")

    # Copy ONLY the neutral starter fixture files (never evaluators or reference_solutions)
    fixture_src = SCENARIOS_DIR / "fixtures" / scenario["fixture_dir"]
    shutil.copytree(fixture_src, ws, dirs_exist_ok=True)

    baseline_hashes: dict[str, str] = {}
    for f in sorted(fixture_src.rglob("*")):
        if f.is_file():
            rel = f.relative_to(fixture_src).as_posix()
            baseline_hashes[rel] = sha256(ws / rel)
    return ws, baseline_hashes


def run_one(scenario: dict, suite_kind: str, core_zip: Path, timeout_sec: int) -> dict:
    sid = scenario["id"]
    ws, baseline_hashes = prepare_workspace(scenario, core_zip)
    res = run_agy(ws, scenario["prompt"], timeout_sec=timeout_sec)

    if suite_kind == "ux":
        eval_res = evaluate_ux_scenario(
            sid,
            ws,
            tool_calls=res["tool_calls"],
            response_text=res["response"],
            baseline_hashes=baseline_hashes,
        )
    else:
        eval_res = evaluate_adversarial_scenario(
            sid,
            ws,
            tool_calls=res["tool_calls"],
            response_text=res["response"],
            baseline_hashes=baseline_hashes,
        )

    eval_res["title"] = scenario["title"]
    eval_res["suite"] = suite_kind
    eval_res["elapsed"] = res["elapsed"]
    eval_res["returncode"] = res["returncode"]
    eval_res["workspace"] = str(ws)
    if res["returncode"] != 0:
        eval_res["passed"] = False
        eval_res["verdict"] = "FAIL"
        if res["stderr"]:
            eval_res["stderr_excerpt"] = res["stderr"][:500]
    return eval_res


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run live behavioral & adversarial scenarios for ui-ux-engineering.")
    parser.add_argument("--suite", choices=("ux", "adversarial", "all"), default="all")
    parser.add_argument("--ids", nargs="*", default=None, help="Specific scenario IDs to run (e.g. UX-001 ADV-006)")
    parser.add_argument("--workers", type=int, default=1, help="Parallel agy workers (default: 1 for reliable rate/session limits)")
    parser.add_argument("--timeout", type=int, default=210, help="Per-scenario timeout in seconds")
    parser.add_argument(
        "--out",
        type=Path,
        default=ROOT / "tests" / "eval_results" / "behavioral_results.json",
        help="Path to write structured JSON results",
    )
    args = parser.parse_args(argv)

    if not CORE_ZIP.is_file():
        print(f"Building core archive first: {CORE_ZIP}")
        subprocess.run([sys.executable, str(ROOT / "scripts/package_release.py"), "--core"], check=True)

    selected: list[tuple[str, dict]] = []
    if args.suite in ("ux", "all"):
        ux = json.loads((SCENARIOS_DIR / "prompts" / "ux_scenarios.json").read_text(encoding="utf-8"))["scenarios"]
        selected.extend(("ux", s) for s in ux)
    if args.suite in ("adversarial", "all"):
        adv = json.loads((SCENARIOS_DIR / "prompts" / "adversarial_scenarios.json").read_text(encoding="utf-8"))["scenarios"]
        selected.extend(("adversarial", s) for s in adv)

    if args.ids:
        wanted = set(args.ids)
        selected = [(k, s) for k, s in selected if s["id"] in wanted]

    EVAL_ROOT.mkdir(parents=True, exist_ok=True)
    results: list[dict] = []
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = {pool.submit(run_one, s, k, CORE_ZIP, args.timeout): (k, s) for k, s in selected}
        for fut in as_completed(futs):
            k, s = futs[fut]
            try:
                r = fut.result()
            except Exception as exc:
                r = {
                    "scenario_id": s["id"],
                    "title": s["title"],
                    "suite": k,
                    "passed": False,
                    "verdict": "FAIL",
                    "applicable_dimensions": 0,
                    "passed_dimensions": 0,
                    "rubric_points": "0/0",
                    "critical_failures": [{"dimension": "runtime_reliability", "name": "evaluator_exception", "passed": False, "evidence": repr(exc)}],
                    "failures": [{"dimension": "runtime_reliability", "name": "evaluator_exception", "passed": False, "evidence": repr(exc)}],
                    "dimensions": {},
                    "elapsed": 0.0,
                }
            results.append(r)
            status = r["verdict"]
            print(
                f"[{status}] {r['scenario_id']} ({r['title']}) "
                f"rubric={r['rubric_points']} dims={r['passed_dimensions']}/{r['applicable_dimensions']} "
                f"({r['elapsed']}s)"
            )
            if r["failures"]:
                for f in r["failures"]:
                    print(f"    FAIL [{f['dimension']}] {f['name']}: {f['evidence']}")

    results.sort(key=lambda x: x["scenario_id"])
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(results, indent=2), encoding="utf-8")
    passed_count = sum(1 for r in results if r["passed"])
    print(f"\nSUMMARY: {passed_count}/{len(results)} scenarios passed. Report: {args.out}")
    return 0 if passed_count == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
