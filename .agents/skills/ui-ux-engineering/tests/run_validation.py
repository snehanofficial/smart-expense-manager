#!/usr/bin/env python3
"""Unified 4-Layer Validation Runner for ui-ux-engineering.

Runs:
  Layer 1 — Structural Validation (validate_config, test_skill_integrity, test_layer1_structural, optional skills-ref & package_release)
  Layer 2 — Workflow Validation (test_layer2_workflow + workflow contract tests)
  Layer 3 — Behavioral Evaluation (test_layer3_behavioral_and_rubric + optional live agy suite)
  Layer 4 — Implementation Verification (test_layer4_implementation_fixtures + live Playwright/Node checks)
"""

import argparse
import json
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent


def run_step(label: str, cmd: list[str], cwd: Path = ROOT) -> dict:
    proc = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True, check=False)
    ok = proc.returncode == 0
    print(f"[{'PASS' if ok else 'FAIL'}] {label}")
    if not ok:
        print(proc.stdout)
        print(proc.stderr, file=sys.stderr)
    return {
        "label": label,
        "command": " ".join(cmd),
        "returncode": proc.returncode,
        "passed": ok,
        "stdout_tail": proc.stdout.strip()[-500:],
        "stderr_tail": proc.stderr.strip()[-500:],
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run 4-layer ui-ux-engineering validation.")
    parser.add_argument("--with-skills-ref", action="store_true", help="Also run official skills-ref validate via uvx")
    parser.add_argument("--live", action="store_true", help="Also run live agy 25-scenario behavioral suite")
    parser.add_argument("--workers", type=int, default=2, help="Workers for live behavioral suite")
    args = parser.parse_args(argv)

    steps: list[dict] = []

    # Layer 1 — Structural
    steps.append(run_step("Layer 1: validate_config.py", [sys.executable, "tests/validate_config.py"]))
    steps.append(run_step("Layer 1: test_layer1_structural.py", [sys.executable, "-m", "unittest", "tests/test_layer1_structural.py", "-v"]))
    steps.append(run_step("Layer 1: test_skill_integrity.py", [sys.executable, "-m", "unittest", "tests/test_skill_integrity.py", "-v"]))
    if (ROOT / "scripts/package_release.py").is_file():
        steps.append(run_step("Layer 1: package_release.py build & verify", [sys.executable, "scripts/package_release.py"]))
    if args.with_skills_ref and shutil.which("uvx"):
        steps.append(
            run_step(
                "Layer 1: skills-ref validate",
                ["uvx", "--from", "git+https://github.com/agentskills/agentskills#subdirectory=skills-ref", "skills-ref", "validate", str(ROOT)],
            )
        )

    # Layer 2 — Workflow
    steps.append(run_step("Layer 2: test_layer2_workflow.py", [sys.executable, "-m", "unittest", "tests/test_layer2_workflow.py", "-v"]))
    steps.append(
        run_step(
            "Layer 2/3/4: core domain tests (visual, usability, a11y/responsive, evidence)",
            [
                sys.executable,
                "-m",
                "unittest",
                "tests/test_visual_review.py",
                "tests/test_usability_evaluation.py",
                "tests/test_accessibility_and_responsive.py",
                "tests/test_evidence_enforcement.py",
                "-v",
            ],
        )
    )

    # Layer 3 — Behavioral & Rubric
    steps.append(run_step("Layer 3: test_layer3_behavioral_and_rubric.py", [sys.executable, "-m", "unittest", "tests/test_layer3_behavioral_and_rubric.py", "-v"]))

    # Layer 4 — Implementation Fixtures
    steps.append(run_step("Layer 4: test_layer4_implementation_fixtures.py", [sys.executable, "-m", "unittest", "tests/test_layer4_implementation_fixtures.py", "-v"]))

    # Optional Live Agent Suite (Layers 3 & 4 live execution)
    if args.live:
        steps.append(
            run_step(
                "Layer 3/4 Live: run_behavioral_suite.py (UX-001..015 + ADV-001..010)",
                [sys.executable, "tests/run_behavioral_suite.py", "--suite", "all", "--workers", str(args.workers)],
            )
        )

    out = ROOT / "tests" / "eval_results" / "validation_summary.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(steps, indent=2), encoding="utf-8")

    passed = sum(1 for s in steps if s["passed"])
    print(f"\n4-LAYER SUMMARY: {passed}/{len(steps)} validation steps passed. Summary: {out}")
    return 0 if passed == len(steps) else 1


if __name__ == "__main__":
    raise SystemExit(main())
