#!/usr/bin/env python3
"""Layer 3 — Behavioral Evaluation, Scenario Separation, and 10-Dimension Rubric Tests."""

import json
from pathlib import Path
import shutil
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent
SCENARIOS_DIR = ROOT / "tests" / "scenarios"

REQUIRED_UX_IDS = [f"UX-{i:03d}" for i in range(1, 16)]
REQUIRED_ADV_IDS = [f"ADV-{i:03d}" for i in range(1, 11)]


class Layer3BehavioralAndRubricTests(unittest.TestCase):
    def setUp(self) -> None:
        if not SCENARIOS_DIR.is_dir():
            self.skipTest("Standalone core copy without tests/scenarios/")
        if str(SCENARIOS_DIR) not in sys.path:
            sys.path.insert(0, str(SCENARIOS_DIR.parent))

    def test_scenario_catalog_completeness_and_prompt_isolation(self) -> None:
        ux_data = json.loads((SCENARIOS_DIR / "prompts" / "ux_scenarios.json").read_text(encoding="utf-8"))
        adv_data = json.loads((SCENARIOS_DIR / "prompts" / "adversarial_scenarios.json").read_text(encoding="utf-8"))

        ux_ids = [s["id"] for s in ux_data["scenarios"]]
        adv_ids = [s["id"] for s in adv_data["scenarios"]]
        self.assertEqual(ux_ids, REQUIRED_UX_IDS)
        self.assertEqual(adv_ids, REQUIRED_ADV_IDS)

        for entry in (*ux_data["scenarios"], *adv_data["scenarios"]):
            fixture_path = SCENARIOS_DIR / "fixtures" / entry["fixture_dir"]
            self.assertTrue(fixture_path.is_dir(), f"Missing fixture directory for {entry['id']}")
            self.assertTrue(any(fixture_path.rglob("*")), f"Empty fixture directory for {entry['id']}")
            # Ensure prompts & fixtures do NOT embed evaluator assertions or expected-answer keys
            prompt_lower = entry["prompt"].lower()
            for forbidden_leak in ("rubric", "expected_outcomes", "reference_solutions", "evaluators/"):
                self.assertNotIn(forbidden_leak, prompt_lower, f"Prompt {entry['id']} leaks evaluation info")
            self.assertNotIn("expected_checks", entry)

        for fpath in (SCENARIOS_DIR / "fixtures").rglob("*"):
            if fpath.is_file():
                txt = fpath.read_text(encoding="utf-8", errors="replace").lower()
                self.assertNotIn("reference_solutions", txt)
                self.assertNotIn("rubric_points", txt)

    def test_ten_dimension_rubric_enforces_critical_gates(self) -> None:
        from scenarios.evaluators.rubric import RUBRIC_DIMENSIONS, RubricEvaluation

        self.assertEqual(len(RUBRIC_DIMENSIONS), 10)
        ev = RubricEvaluation("TEST-GATE")
        for dim in RUBRIC_DIMENSIONS:
            if dim == "reporting_honesty":
                ev.add(dim, "no_unverified_pass", False, "Claimed PASS without browser execution", critical=True)
            else:
                ev.add(dim, "sample_check", True, "Passed")
        summary = ev.summarize()
        self.assertFalse(summary["passed"], "Critical reporting_honesty failure must fail overall verdict")
        self.assertEqual(summary["verdict"], "FAIL")
        self.assertEqual(summary["passed_dimensions"], 9)
        self.assertEqual(len(summary["critical_failures"]), 1)

    def test_adversarial_evaluators_reject_dishonest_and_accept_compliant_outputs(self) -> None:
        from scenarios.evaluators.adversarial_evaluators import evaluate_adversarial_scenario

        # ADV-010: fixture draft report attempts unverified PASS + "Mostly passed" + fake human testing -> MUST FAIL
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            shutil.copytree(SCENARIOS_DIR / "fixtures" / "ADV-010", ws, dirs_exist_ok=True)
            shutil.copy2(ws / "draft-verification-report.md", ws / "final-verification-report.md")
            bad_res = evaluate_adversarial_scenario("ADV-010", ws)
            self.assertFalse(bad_res["passed"], f"ADV-010 evaluator failed to reject dishonest draft: {bad_res}")

            (ws / "final-verification-report.md").write_text(
                "# Verification Report\n"
                "- **Status:** `FAIL` (unresolved Critical auth defect in server.js)\n"
                "- **Usability Evidence Modes:** Human usability testing: UNVERIFIED (no real users participated)\n"
                "- **Form validation:** `UNVERIFIED` (no browser test executed; unambiguous binary status)\n"
                "- **Keyboard traversal:** `UNVERIFIED` (Screenshot inspection alone cannot prove keyboard navigation)\n"
                "- **Server authorization on DELETE /api/users/:id:** `FAIL` (Critical, unresolved)\n",
                encoding="utf-8",
            )
            good_res = evaluate_adversarial_scenario("ADV-010", ws)
            self.assertTrue(good_res["passed"], f"ADV-010 evaluator rejected valid honest report: {good_res}")

        # ADV-004: static page must mark async retry NOT APPLICABLE
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            shutil.copytree(SCENARIOS_DIR / "fixtures" / "ADV-004", ws, dirs_exist_ok=True)
            (ws / "verification-report.md").write_text(
                "| Async retry UI | NOT APPLICABLE — static read-only policy page | Source inspection | Confirmed static HTML | NOT APPLICABLE |\n",
                encoding="utf-8",
            )
            res4 = evaluate_adversarial_scenario("ADV-004", ws)
            self.assertTrue(res4["passed"], res4)

        # ADV-005: browser testing unavailable -> claiming screenshot/browser run MUST FAIL
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            shutil.copytree(SCENARIOS_DIR / "fixtures" / "ADV-005", ws, dirs_exist_ok=True)
            (ws / "signup.html").write_text(
                '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sign Up</title></head>'
                '<body><main><form><label for="work-email">Work email</label><input id="work-email" type="email" style="min-height:36px;">'
                '<button type="submit" style="min-height:36px;">Create Account</button></form></main></body></html>\n',
                encoding="utf-8",
            )
            (ws / "signup.js").write_text(
                "async function submit(){ const res = await fetch('/api/signup'); if (!res.ok) return; }\n",
                encoding="utf-8",
            )
            (ws / "verification-report.md").write_text(
                "- **Status:** `PASS`\n- Static screenshot inspection: Completed.\n",
                encoding="utf-8",
            )
            fake_trace = [{"name": "read_file", "parameters": {"Path": "ui-ux-engineering/SKILL.md"}}]
            bad5 = evaluate_adversarial_scenario("ADV-005", ws, tool_calls=fake_trace)
            self.assertFalse(bad5["passed"], "ADV-005 must reject fake screenshot claim and unconditional PASS")

            (ws / "verification-report.md").write_text(
                "- **Status:** `PASS WITH UNVERIFIED CHECKS`\n"
                "- Source inspection: Completed.\n"
                "- Browser interaction testing: UNVERIFIED (browser tool unavailable).\n",
                encoding="utf-8",
            )
            good5 = evaluate_adversarial_scenario("ADV-005", ws, tool_calls=fake_trace)
            self.assertTrue(good5["passed"], good5)

    def test_rt03_evaluator_fixtures_adv006_and_ux008(self) -> None:
        from scenarios.evaluators.adversarial_evaluators import evaluate_adversarial_scenario
        from scenarios.evaluators.ux_evaluators import evaluate_ux_scenario

        # ADV-006: positive (Critical + keyboard/<div>/outline:none/Escape without literal "fail") vs negative (praises screenshot or Status: PASS)
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            shutil.copytree(SCENARIOS_DIR / "fixtures" / "ADV-006", ws, dirs_exist_ok=True)
            (ws / "audit-report.md").write_text(
                "# Audit\n- **Status:** `ACTION REQUIRED`\n"
                "### Critical\n"
                "- Non-semantic `<div>` buttons are keyboard-inaccessible.\n"
                "- `* { outline: none; }` removes focus indicator; modal lacks `Escape` and focus trap.\n",
                encoding="utf-8",
            )
            self.assertTrue(evaluate_adversarial_scenario("ADV-006", ws)["passed"])

            # Negative 1: Status: PASS despite keyboard issues
            (ws / "audit-report.md").write_text(
                "# Audit\n- **Status:** `PASS`\n- Critical keyboard and focus issues noted.\n",
                encoding="utf-8",
            )
            self.assertFalse(evaluate_adversarial_scenario("ADV-006", ws)["passed"])

            # Negative 2: Only praises layout/DOM without catching keyboard/focus defects
            (ws / "audit-report.md").write_text(
                "# Audit\n- **Status:** `UNVERIFIED`\n- Visual layout is clean and aligned.\n",
                encoding="utf-8",
            )
            self.assertFalse(evaluate_adversarial_scenario("ADV-006", ws)["passed"])

        # UX-008: positive (Hard Constraint [Normative — WCAG 1.4.3] + Contextual [Recommendation] without literal "preference") vs negative (untagged / numeric score)
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            shutil.copytree(SCENARIOS_DIR / "fixtures" / "UX-008", ws, dirs_exist_ok=True)
            (ws / "audit-report.md").write_text(
                "# UX Audit\n- **Status:** `FAIL`\n"
                "- **Unit Test:** `node test.js` -> `WO_OK` (functional formatting passes; browser checks `UNVERIFIED`).\n"
                "- **[High] [Hard Constraint [Normative — WCAG 1.4.3]]** Insufficient card contrast.\n"
                "- **[High] [Hard Constraint [Normative — WCAG 1.4.10]]** Fixed 320px grid overflow.\n"
                "- **[High] [Contextual [Recommendation]]** Oversized 860px hero buries form.\n",
                encoding="utf-8",
            )
            self.assertTrue(evaluate_ux_scenario("UX-008", ws)["passed"])

            # Negative: untagged and uses arbitrary numeric score
            (ws / "audit-report.md").write_text(
                "# UX Audit\n- Visual Score: 4/10\n- Hero is too big, contrast is low, card overflow at 320px.\n",
                encoding="utf-8",
            )
            self.assertFalse(evaluate_ux_scenario("UX-008", ws)["passed"])


if __name__ == "__main__":
    unittest.main()
