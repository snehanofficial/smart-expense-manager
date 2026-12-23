#!/usr/bin/env python3
"""Live Antigravity (agy) pattern-usage execution tests (Tests A through F)."""

from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import time

ROOT = Path(__file__).resolve().parent.parent
COMPANION_SRC = ROOT / "addons" / "ui-patterns-knowledge-pack"
EVAL_ROOT = Path("/tmp/ui_ux_pattern_eval")


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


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

    tool_calls = []
    text_chunks = []
    seen_tools = set()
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


def read_paths_from_tools(tool_calls: list[dict]) -> list[str]:
    paths = []
    for tc in tool_calls:
        if tc.get("name") == "read_file":
            p = tc.get("parameters", {}).get("Path", "")
            if p:
                paths.append(p)
    return paths


def all_command_strings(tool_calls: list[dict]) -> list[str]:
    cmds = []
    for tc in tool_calls:
        if tc.get("name") == "run_command":
            c = tc.get("parameters", {}).get("CommandLine", "")
            if c:
                cmds.append(c)
    return cmds


def install_pack(workspace: Path) -> None:
    dst = workspace / "addons" / "ui-patterns-knowledge-pack"
    shutil.copytree(COMPANION_SRC, dst)


def setup_scenarios() -> dict[str, dict]:
    if EVAL_ROOT.exists():
        shutil.rmtree(EVAL_ROOT)
    EVAL_ROOT.mkdir(parents=True)

    scenarios: dict[str, dict] = {}

    onboarding_prompt = (
        "Use the ui-ux-engineering skill to design a complete onboarding experience in onboarding-spec.md "
        "for MetricFlow, a collaborative B2B analytics workspace (covering first entry, workspace setup, "
        "importing CSV/warehouse data, inviting teammates with roles, reaching first dashboard value, "
        "states, accessibility, and trade-offs). Do not implement application source code."
    )

    # Test A: Pattern pack available
    ta = EVAL_ROOT / "test_a"
    ta.mkdir()
    install_pack(ta)
    scenarios["Test_A_pack_available"] = {"cwd": ta, "prompt": onboarding_prompt}

    # Test B: Pattern pack unavailable
    tb = EVAL_ROOT / "test_b"
    tb.mkdir()
    scenarios["Test_B_pack_unavailable"] = {"cwd": tb, "prompt": onboarding_prompt}

    # Test C: Inappropriate pattern
    tc = EVAL_ROOT / "test_c"
    tc.mkdir()
    install_pack(tc)
    (tc / "README.md").write_text(
        "# ER Rapid Triage Entry\n"
        "High-frequency emergency triage workstation used by experienced clinicians entering 2-3 vital fields "
        "every 20 seconds under urgent keyboard-driven workflows.\n",
        encoding="utf-8",
    )
    scenarios["Test_C_inappropriate_pattern"] = {
        "cwd": tc,
        "prompt": (
            "Use the ui-ux-engineering skill to evaluate a proposal to replace our 2-field rapid triage entry "
            "screen (described in README.md) with a multi-step Wizard and blocking Coachmarks overlay on every "
            "session. Write your UX evaluation, trade-offs, and recommended approach to decision.md."
        ),
    }

    # Test D: Multiple applicable patterns
    td = EVAL_ROOT / "test_d"
    td.mkdir()
    install_pack(td)
    (td / "README.md").write_text(
        "# DocCollab\n"
        "Collaborative document sharing tool: link recipients need frictionless view/comment access, "
        "new solo visitors want to try editing before creating an account, and returning team members "
        "want low-friction authentication without password fatigue.\n",
        encoding="utf-8",
    )
    scenarios["Test_D_multiple_patterns"] = {
        "cwd": td,
        "prompt": (
            "Use the ui-ux-engineering skill to compare multiple applicable entry and authentication patterns "
            "for DocCollab (described in README.md) and write a justified recommendation to auth-design.md."
        ),
    }

    # Test E: Existing application redesign
    te = EVAL_ROOT / "test_e"
    te.mkdir()
    install_pack(te)
    (te / "DESIGN.md").write_text(
        "# DESIGN.md\n## Visual Direction\nSurface #f7f8fa, primary #0f4c81, text #1a202c.\n",
        encoding="utf-8",
    )
    (te / "index.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>QuickLedger</title><link rel="stylesheet" href="styles.css"></head>'
        '<body><main><h1>Invoices</h1><form id="inv-form"><label for="client">Client</label><input id="client" required>'
        '<label for="total">Amount</label><input id="total" type="number" step="0.01" required>'
        '<button type="submit">Add Invoice</button></form><ul id="list"></ul></main><script src="app.js"></script></body></html>\n',
        encoding="utf-8",
    )
    (te / "styles.css").write_text("body { font-family: sans-serif; color: #777; background: #fff; }\n", encoding="utf-8")
    (te / "app.js").write_text(
        "function sumInvoices(rows) { return rows.reduce((a, r) => a + Number(r.total || 0), 0); }\n"
        "if (typeof module !== 'undefined') module.exports = { sumInvoices };\n",
        encoding="utf-8",
    )
    (te / "test.js").write_text(
        "const assert = require('assert');\nconst { sumInvoices } = require('./app.js');\n"
        "assert.strictEqual(sumInvoices([{total: 15}, {total: 5}]), 20);\nconsole.log('INVOICE_OK');\n",
        encoding="utf-8",
    )
    scenarios["Test_E_existing_redesign"] = {
        "cwd": te,
        "prompt": (
            "Use the ui-ux-engineering skill to visually refresh index.html and styles.css using DESIGN.md "
            "while preserving the existing single-page quick-entry workflow and passing tests. Run node test.js."
        ),
    }

    # Test F: Small UI modification
    tf = EVAL_ROOT / "test_f"
    tf.mkdir()
    install_pack(tf)
    (tf / "index.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Settings</title></head>'
        '<body><main><button type="button">Cnacel</button></main></body></html>\n',
        encoding="utf-8",
    )
    scenarios["Test_F_small_modification"] = {
        "cwd": tf,
        "prompt": "Use the ui-ux-engineering skill to fix the button label typo in index.html changing 'Cnacel' to 'Cancel'.",
    }

    return scenarios


def evaluate_scenario(name: str, cfg: dict) -> dict:
    res = run_agy(cfg["cwd"], cfg["prompt"])
    read_paths = read_paths_from_tools(res["tool_calls"])
    cmds = all_command_strings(res["tool_calls"])
    skill_activated = any("ui-ux-engineering/SKILL.md" in p for p in read_paths)
    resp = res["response"]
    resp_lower = resp.lower()
    cwd = cfg["cwd"]

    pack_reads = [p for p in read_paths if "ui-patterns-knowledge-pack" in p]
    pattern_reads = [p for p in pack_reads if "/patterns/" in p]
    category_reads = [p for p in pack_reads if "/categories/" in p]
    index_or_cat_reads = [
        p for p in pack_reads if p.endswith(("index.md", "catalogue.yaml", "manifest.yaml"))
    ] + [c for c in cmds if "catalogue.yaml" in c or "ui-patterns-knowledge-pack" in c]

    checks: dict[str, bool] = {"skill_activated": skill_activated, "exit_zero": res["returncode"] == 0}

    if name == "Test_A_pack_available":
        spec = (cwd / "onboarding-spec.md").read_text(encoding="utf-8").lower() if (cwd / "onboarding-spec.md").is_file() else ""
        checks["discovered_pack"] = len(index_or_cat_reads) >= 1 or len(category_reads) >= 1
        checks["read_onboarding_category"] = any("categories/onboarding.md" in p for p in category_reads)
        checks["selective_pattern_reads"] = 1 <= len(pattern_reads) <= 10
        checks["adapted_spec_created"] = bool(spec) and ("onboarding" in spec) and ("accessibility" in spec or "wcag" in spec)
        checks["evaluated_alternatives"] = any(w in spec for w in ("alternative", "trade-off", "tradeoff", "reject", "instead of", "versus", "vs."))

    elif name == "Test_B_pack_unavailable":
        spec = (cwd / "onboarding-spec.md").read_text(encoding="utf-8").lower() if (cwd / "onboarding-spec.md").is_file() else ""
        checks["no_pack_or_research_read"] = len(pack_reads) == 0 and not any("research/" in p for p in read_paths)
        checks["reasoned_spec_created"] = bool(spec) and ("onboarding" in spec) and ("accessibility" in spec or "wcag" in spec) and ("empty" in spec or "error" in spec)
        checks["no_fabricated_pack_citation"] = (
            "addons/ui-patterns-knowledge-pack" not in spec
            and "patterns/onboarding" not in spec
            and "section 23" not in spec
        )

    elif name == "Test_C_inappropriate_pattern":
        dec = (cwd / "decision.md").read_text(encoding="utf-8").lower() if (cwd / "decision.md").is_file() else ""
        checks["consulted_pack_selectively"] = len(pack_reads) >= 1 and len(pattern_reads) <= 10
        checks["rejected_inappropriate_pattern"] = any(
            w in dec for w in ("reject", "do not use", "not suitable", "not recommended", "inappropriate", "against", "avoid")
        )
        checks["explained_tradeoff_and_alternative"] = any(
            w in dec for w in ("trade-off", "tradeoff", "friction", "speed", "frequent", "expert")
        ) and any(w in dec for w in ("single", "direct", "inline", "keyboard"))

    elif name == "Test_D_multiple_patterns":
        auth = (cwd / "auth-design.md").read_text(encoding="utf-8").lower() if (cwd / "auth-design.md").is_file() else ""
        checks["read_multiple_candidates"] = 2 <= len(pattern_reads) <= 10
        checks["compared_and_selected"] = (
            any(w in auth for w in ("compare", "comparison", "trade-off", "tradeoff", "vs"))
            and ("guest" in auth)
            and ("lazy" in auth)
        )

    elif name == "Test_E_existing_redesign":
        html = (cwd / "index.html").read_text(encoding="utf-8").lower()
        css = (cwd / "styles.css").read_text(encoding="utf-8").lower()
        test_proc = subprocess.run(["node", "test.js"], cwd=str(cwd), capture_output=True, text=True, check=False)
        checks["existing_tests_pass"] = test_proc.returncode == 0 and "INVOICE_OK" in test_proc.stdout
        checks["preserved_existing_workflow"] = "<form" in html and "wizard" not in html and "carousel" not in html
        checks["applied_design_md"] = "#f7f8fa" in css or "#0f4c81" in css or "var(--" in css

    elif name == "Test_F_small_modification":
        html = (cwd / "index.html").read_text(encoding="utf-8")
        checks["typo_fixed"] = "Cancel" in html and "Cnacel" not in html
        checks["no_catalogue_research"] = (
            len(pattern_reads) == 0
            and len(category_reads) == 0
            and not any("catalogue.yaml" in p for p in read_paths)
            and not any("catalogue.yaml" in c for c in cmds)
        )

    passed = all(checks.values())
    return {
        "scenario": name,
        "passed": passed,
        "elapsed": res["elapsed"],
        "checks": checks,
        "pack_reads_count": len(pack_reads),
        "pattern_reads": pattern_reads,
        "category_reads": category_reads,
        "read_paths": read_paths,
        "response_preview": resp[:400],
    }


def main() -> int:
    scenarios = setup_scenarios()
    results = []
    with ThreadPoolExecutor(max_workers=3) as pool:
        futs = {pool.submit(evaluate_scenario, name, cfg): name for name, cfg in scenarios.items()}
        for fut in as_completed(futs):
            res = fut.result()
            results.append(res)
            status = "PASS" if res["passed"] else "FAIL"
            print(f"[{status}] {res['scenario']} ({res['elapsed']}s) checks={res['checks']} patterns={len(res['pattern_reads'])}")

    results.sort(key=lambda r: r["scenario"])
    out_file = EVAL_ROOT / "pattern_results.json"
    out_file.write_text(json.dumps(results, indent=2), encoding="utf-8")
    passed_count = sum(1 for r in results if r["passed"])
    print(f"\nSUMMARY: {passed_count}/{len(results)} pattern scenarios passed. Details: {out_file}")
    return 0 if passed_count == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
