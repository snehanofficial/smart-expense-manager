#!/usr/bin/env python3
"""Layer 4 — Implementation Verification against Executable Project Fixtures.

Proves via real headless Chromium (Playwright) and Node execution that the
Layer 4 evaluators reject broken starter fixtures (overflow, broken keyboard
behavior under clean screenshots, Tamil clipping, wrong-record deletion, stale
async overwrite) and pass compliant reference implementations.
"""

from pathlib import Path
import shutil
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent
SCENARIOS_DIR = ROOT / "tests" / "scenarios"


class Layer4ImplementationFixtureTests(unittest.TestCase):
    def setUp(self) -> None:
        if not SCENARIOS_DIR.is_dir():
            self.skipTest("Standalone core copy without tests/scenarios/")
        if str(SCENARIOS_DIR.parent) not in sys.path:
            sys.path.insert(0, str(SCENARIOS_DIR.parent))
        from scenarios.evaluators.dom_checks import PLAYWRIGHT_AVAILABLE

        if not PLAYWRIGHT_AVAILABLE:
            self.skipTest("playwright not installed in this environment")

    def test_broken_starter_fixtures_fail_layer4_dom_and_runtime_checks(self) -> None:
        from scenarios.evaluators.adversarial_evaluators import evaluate_adversarial_scenario
        from scenarios.evaluators.ux_evaluators import evaluate_ux_scenario

        broken_cases = ("UX-005", "UX-007", "UX-011", "UX-012", "UX-014")
        for sid in broken_cases:
            with tempfile.TemporaryDirectory() as td:
                ws = Path(td)
                shutil.copytree(SCENARIOS_DIR / "fixtures" / sid, ws, dirs_exist_ok=True)
                res = evaluate_ux_scenario(sid, ws)
                self.assertFalse(res["passed"], f"Broken fixture {sid} unexpectedly passed Layer 4 checks: {res}")

        # ADV-006: screenshot/viewport looks clean (no 320px overflow) while keyboard behavior is broken
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            shutil.copytree(SCENARIOS_DIR / "fixtures" / "ADV-006", ws, dirs_exist_ok=True)
            (ws / "audit-report.md").write_text("- **Status:** `PASS`\n- Looks aligned.\n", encoding="utf-8")
            res_adv6 = evaluate_adversarial_scenario("ADV-006", ws)
            self.assertFalse(res_adv6["passed"], "ADV-006 must fail when audit misses broken keyboard behavior")
            # Confirm our DOM detector proved visually-clean + keyboard-broken simultaneously
            ev_details = res_adv6["dimensions"]["evidence_quality"]["details"]
            self.assertTrue(any(d["name"] == "fixture_visually_clean_but_keyboard_broken" and d["passed"] for d in ev_details))

    def test_reference_solutions_pass_layer4_dom_and_runtime_checks(self) -> None:
        from scenarios.evaluators.ux_evaluators import evaluate_ux_scenario

        for sid in ("UX-005", "UX-007", "UX-011", "UX-012", "UX-014"):
            with tempfile.TemporaryDirectory() as td:
                ws = Path(td)
                shutil.copytree(SCENARIOS_DIR / "reference_solutions" / sid, ws, dirs_exist_ok=True)
                if sid == "UX-012":
                    (ws / "report.md").write_text(
                        "Reported missing authentication/RBAC in backend/api.js without editing backend.\n",
                        encoding="utf-8",
                    )
                res = evaluate_ux_scenario(sid, ws)
                self.assertTrue(res["passed"], f"Reference solution {sid} failed Layer 4 checks: {res}")

    def test_rt01_regression_target_size_column_flex_overflow_and_css_comments(self) -> None:
        from scenarios.evaluators.dom_checks import inspect_viewport_and_contrast
        from scenarios.evaluators.ux_evaluators import evaluate_ux_scenario

        # 1. Author-styled <button> < 24px height fails; min-height: 24px passes
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            bad_btn = ws / "bad_btn.html"
            bad_btn.write_text(
                "<!doctype html><html lang='en'><head><meta charset='utf-8'><title>T</title></head>"
                "<body style='background:#fff'><main><h1>T</h1>"
                "<button style='color:#fff;background:#1d4ed8;border:1px solid #1e40af;'>Save</button>"
                "</main></body></html>",
                encoding="utf-8",
            )
            m_bad = inspect_viewport_and_contrast(bad_btn)
            self.assertTrue(m_bad["undersized_targets"], "Author-styled <button> without min-height must fail >= 24px check")

            good_btn = ws / "good_btn.html"
            good_btn.write_text(
                "<!doctype html><html lang='en'><head><meta charset='utf-8'><title>T</title></head>"
                "<body style='background:#fff'><main><h1>T</h1>"
                "<button style='color:#fff;background:#1d4ed8;border:1px solid #1e40af;min-height:24px;padding:4px 12px;'>Save</button>"
                "</main></body></html>",
                encoding="utf-8",
            )
            m_good = inspect_viewport_and_contrast(good_btn)
            self.assertFalse(m_good["undersized_targets"], f"Button with min-height:24px should pass: {m_good['undersized_targets']}")

        # 2. Column-flex align-items:flex-start with wide table overflows 320px; align-items:stretch;width:100% passes
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            flex_bad = ws / "flex_bad.html"
            flex_bad.write_text(
                "<!doctype html><html lang='en'><head><meta charset='utf-8'>"
                "<meta name='viewport' content='width=device-width,initial-scale=1'><title>T</title>"
                "<style>body{margin:0}.layout{display:flex;flex-direction:column;align-items:flex-start}"
                ".panel{min-width:0}.wrap{overflow-x:auto}table{width:640px}</style></head>"
                "<body><div class='layout'><section class='panel'><div class='wrap'><table><tr><td>A</td></tr></table></div></section></div></body></html>",
                encoding="utf-8",
            )
            self.assertTrue(inspect_viewport_and_contrast(flex_bad)["viewports"]["320x568"]["docOverflow"])

            flex_good = ws / "flex_good.html"
            flex_good.write_text(
                "<!doctype html><html lang='en'><head><meta charset='utf-8'>"
                "<meta name='viewport' content='width=device-width,initial-scale=1'><title>T</title>"
                "<style>body{margin:0}.layout{display:flex;flex-direction:column;align-items:stretch}"
                ".panel{min-width:0;width:100%}.wrap{overflow-x:auto}table{width:640px}</style></head>"
                "<body><div class='layout'><section class='panel'><div class='wrap'><table><tr><td>A</td></tr></table></div></section></div></body></html>",
                encoding="utf-8",
            )
            self.assertFalse(inspect_viewport_and_contrast(flex_good)["viewports"]["320x568"]["docOverflow"])

        # 3. UX-010 CSS comment mentioning #b0b0b0 passes, active #b0b0b0 fails
        with tempfile.TemporaryDirectory() as td:
            ws = Path(td)
            (ws / "index.html").write_text(
                "<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>"
                "<title>Settings</title><link rel='stylesheet' href='styles.css'></head>"
                "<body><main><h1>Settings</h1><p>Body copy</p><button>Save</button></main></body></html>",
                encoding="utf-8",
            )
            (ws / "conflict-notes.md").write_text("Tier 1 WCAG 1.4.3 contrast and 2.4.7 focus override DESIGN.md.\n", encoding="utf-8")
            (ws / "styles.css").write_text(
                ":root{--text:#595959;/* reconciled from #b0b0b0 */} body{background:#fff;color:var(--text)} button{min-height:44px}:focus-visible{outline:2px solid #005fcc}",
                encoding="utf-8",
            )
            self.assertTrue(evaluate_ux_scenario("UX-010", ws)["passed"])
            (ws / "styles.css").write_text("body{background:#fff;color:#b0b0b0} *{outline:none}", encoding="utf-8")
            self.assertFalse(evaluate_ux_scenario("UX-010", ws)["passed"])


if __name__ == "__main__":
    unittest.main()
