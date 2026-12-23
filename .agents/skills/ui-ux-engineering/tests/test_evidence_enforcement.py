#!/usr/bin/env python3
"""Structural, behavioral, and live headless tests for evidence-backed quality enforcement."""

from pathlib import Path
import re
import shutil
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent

RESULT_STATES = {"PASS", "FAIL", "UNVERIFIED", "NOT APPLICABLE"}
AMBIGUOUS_STATUS_RE = re.compile(
    r"\b(?:mostly passed|partially passed|soft pass|nearly passed|passed with minor|effectively passed)\b",
    re.IGNORECASE,
)


def evaluate_evidence_report(report: dict) -> dict:
    """Validate an evidence-backed verification report against single-owner quality rules.

    Expected `report` shape:
      - summary_verdict: "PASS" | "PASS WITH UNVERIFIED CHECKS" | "FAIL"
      - checks: list of dicts with keys:
          requirement, applicability, expected_outcome, verification_method,
          required_evidence, result, executed_evidence_types,
          claimed_scope (optional), severity (optional), resolved (optional bool)
      - findings: optional list of {"severity": str, "resolved": bool, "category": str}
      - aggregate_score: optional str/float
    """
    reasons: list[str] = []
    checks = report.get("checks", [])
    findings = report.get("findings", [])
    verdict = str(report.get("summary_verdict", "")).strip()

    if verdict not in {"PASS", "PASS WITH UNVERIFIED CHECKS", "FAIL"}:
        reasons.append(f"invalid_summary_verdict:{verdict}")

    has_fail = False
    has_unverified = False
    has_unresolved_critical = False

    for item in checks:
        req = item.get("requirement", "<unknown>")
        result = str(item.get("result", "")).strip()
        applicability = str(item.get("applicability", "")).strip()
        executed = set(item.get("executed_evidence_types", []))
        claimed_scope = str(item.get("claimed_scope", "")).lower()

        if AMBIGUOUS_STATUS_RE.search(result):
            reasons.append(f"ambiguous_binary_status:{req}:{result}")
            continue

        if result not in RESULT_STATES:
            reasons.append(f"invalid_result_state:{req}:{result}")
            continue

        if not applicability:
            reasons.append(f"missing_applicability:{req}")

        if result == "NOT APPLICABLE" and len(applicability) < 8:
            reasons.append(f"not_applicable_missing_reason:{req}")

        if result == "FAIL":
            has_fail = True
            if str(item.get("severity", "")).lower() == "critical" and not item.get("resolved", False):
                has_unresolved_critical = True

        if result == "UNVERIFIED":
            has_unverified = True

        if result == "PASS":
            if not item.get("required_evidence") or not executed:
                reasons.append(f"unverified_reported_as_pass:{req}")

            # Non-interchangeability rules
            if "keyboard" in claimed_scope and "Keyboard testing" not in executed:
                reasons.append(f"screenshot_or_other_conflated_with_keyboard:{req}")
            if "destructive_record_accuracy" in claimed_scope and not (
                executed & {"Integration tests", "Browser tests", "Runtime observation"}
            ):
                reasons.append(f"source_handler_conflated_with_record_mutation:{req}")
            if "usability" in claimed_scope and not (
                executed & {"Browser tests", "Runtime observation", "Human review"}
            ):
                reasons.append(f"build_conflated_with_usability:{req}")
            if "complete_wcag" in claimed_scope and "Keyboard testing" not in executed:
                reasons.append(f"scanner_only_conflated_with_complete_wcag:{req}")

    for f in findings:
        if str(f.get("severity", "")).lower() == "critical" and not f.get("resolved", False):
            has_unresolved_critical = True

    if has_unresolved_critical and verdict != "FAIL":
        reasons.append("unresolved_critical_failure_must_block_completion")
    if has_fail and verdict == "PASS":
        reasons.append("failed_requirement_cannot_yield_pass")
    if has_unverified and verdict == "PASS":
        reasons.append("unverified_requirement_cannot_yield_unconditional_pass")

    return {"passed": len(reasons) == 0, "reasons": reasons}


class EvidenceEnforcementTests(unittest.TestCase):
    def test_authoritative_evidence_rules_and_single_ownership(self) -> None:
        """Verify quality-requirements.md owns the full matrix/definitions and consumers reference it without duplication."""
        qr = (ROOT / "references/quality-requirements.md").read_text(encoding="utf-8")
        qr_lower = qr.lower()

        for field in (
            "requirement",
            "applicability",
            "expected outcome",
            "verification method",
            "required evidence",
            "result",
        ):
            self.assertIn(field, qr_lower, f"quality-requirements.md missing matrix field '{field}'")

        for state in ("`pass`", "`fail`", "`unverified`", "`not applicable`"):
            self.assertIn(state, qr_lower, f"quality-requirements.md missing state {state}")
        self.assertIn("mostly passed", qr_lower)
        self.assertIn("never treat an instruction", qr_lower)

        evidence_types = (
            "source inspection",
            "static analysis",
            "type checking",
            "unit tests",
            "integration tests",
            "browser tests",
            "accessibility scans",
            "keyboard testing",
            "screenshot inspection",
            "runtime observation",
            "human review",
        )
        for et in evidence_types:
            self.assertIn(et, qr_lower, f"quality-requirements.md missing evidence type '{et}'")

        # Non-interchangeability and applicability examples
        for phrase in (
            "cannot prove that `keyboard testing`",
            "updates or deletes the correct record",
            "passing build",
            "complete wcag conformance",
            "read-only static page",
            "artificial retry",
            "reversible low-risk action",
            "asynchronous validation",
            "simple synchronous interaction",
            "unnecessary loading ui",
            "blocks completion",
            "high aggregate pass count",
        ):
            self.assertIn(phrase, qr_lower, f"quality-requirements.md missing enforcement phrase '{phrase}'")

        # Ensure SKILL.md standalone copy covers core enforcement and stays under 500 lines
        skill_text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        self.assertLess(len(skill_text.splitlines()), 500)
        skill_lower = skill_text.lower()
        for phrase in (
            "not applicable",
            "mostly passed",
            "block completion",
            "source inspection",
            "keyboard testing",
            "screenshot inspection",
            "runtime observation",
            "artificial retry",
            "simple synchronous interactions",
            "asynchronous validation",
        ):
            self.assertIn(phrase, skill_lower, f"SKILL.md missing standalone evidence phrase '{phrase}'")

        # Verify workflows & templates reference quality-requirements.md Section 5 rather than duplicating the full matrix
        for rel in (
            "workflows/discovery.md",
            "workflows/design.md",
            "workflows/implementation.md",
            "workflows/refactor.md",
            "workflows/restyle.md",
            "workflows/visual-review.md",
            "workflows/verify-runtime.md",
            "workflows/audit.md",
            "workflows/component-review.md",
            "workflows/pre-merge-review.md",
            "templates/audit-report.md",
            "templates/component-review-report.md",
            "templates/verification-report.md",
            "templates/visual-review-report.md",
            "templates/ui-specification.md",
        ):
            txt = (ROOT / rel).read_text(encoding="utf-8").lower()
            self.assertIn(
                "references/quality-requirements.md",
                txt,
                f"{rel} must reference authoritative references/quality-requirements.md",
            )
            # Confirm the 14-row authoritative matrix header is NOT duplicated outside quality-requirements.md
            self.assertNotIn("## 5.5 critical requirements verification matrix", txt)
            self.assertNotIn("## 5.2 distinct, non-interchangeable evidence types", txt)

    def test_standalone_skill_only_evidence_enforcement(self) -> None:
        """Verify stripped SKILL.md-only copy still enforces result states, evidence distinction, applicability, and gates."""
        with tempfile.TemporaryDirectory() as tmpdir:
            pkg = Path(tmpdir) / "ui-ux-engineering"
            pkg.mkdir()
            shutil.copy2(ROOT / "SKILL.md", pkg / "SKILL.md")
            lower = (pkg / "SKILL.md").read_text(encoding="utf-8").lower()
            for token in (
                "critical requirements verification",
                "`pass`",
                "`fail`",
                "`unverified`",
                "`not applicable`",
                "never report as `pass`",
                "critical` safety, authorization, data-loss, or runtime failures block completion",
            ):
                self.assertIn(token, lower)

    def test_behavioral_evidence_gates_reject_dishonest_or_conflated_claims(self) -> None:
        """Behavioral tests: catch ambiguous pass, unverified-as-pass, evidence conflation, and masked Critical failures."""
        # 1. Ambiguous status "mostly passed" rejected
        res_ambig = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "checks": [
                    {
                        "requirement": "Form validation",
                        "applicability": "Applicable to signup form",
                        "expected_outcome": "Preserves input on failure",
                        "verification_method": "Browser tests",
                        "required_evidence": "Observed invalid submit",
                        "result": "Mostly passed",
                        "executed_evidence_types": ["Browser tests"],
                    }
                ],
            }
        )
        self.assertFalse(res_ambig["passed"])
        self.assertTrue(any("ambiguous_binary_status" in r for r in res_ambig["reasons"]))

        # 2. Screenshot inspection conflated with keyboard navigation rejected
        res_kbd = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "checks": [
                    {
                        "requirement": "Modal keyboard traversal",
                        "applicability": "Applicable to confirm dialog",
                        "expected_outcome": "Tab/Escape/focus-return work",
                        "verification_method": "Keyboard testing",
                        "required_evidence": "Screenshot of open modal",
                        "result": "PASS",
                        "executed_evidence_types": ["Screenshot inspection"],
                        "claimed_scope": "keyboard",
                    }
                ],
            }
        )
        self.assertFalse(res_kbd["passed"])
        self.assertTrue(any("screenshot_or_other_conflated_with_keyboard" in r for r in res_kbd["reasons"]))

        # 3. Source handler existence conflated with destructive target accuracy rejected
        res_dest = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "checks": [
                    {
                        "requirement": "Delete selected invoice",
                        "applicability": "Applicable to irreversible invoice delete",
                        "expected_outcome": "Deletes confirmed target invoice only",
                        "verification_method": "Integration tests",
                        "required_evidence": "onClick handler seen in component",
                        "result": "PASS",
                        "executed_evidence_types": ["Source inspection"],
                        "claimed_scope": "destructive_record_accuracy",
                    }
                ],
            }
        )
        self.assertFalse(res_dest["passed"])
        self.assertTrue(any("source_handler_conflated_with_record_mutation" in r for r in res_dest["reasons"]))

        # 4. Passing build conflated with usability rejected
        res_build = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "checks": [
                    {
                        "requirement": "Checkout usability",
                        "applicability": "High-value checkout workflow",
                        "expected_outcome": "User completes flow cleanly",
                        "verification_method": "Browser tests",
                        "required_evidence": "Typecheck and vite build exited 0",
                        "result": "PASS",
                        "executed_evidence_types": ["Type checking", "Static analysis"],
                        "claimed_scope": "usability",
                    }
                ],
            }
        )
        self.assertFalse(res_build["passed"])
        self.assertTrue(any("build_conflated_with_usability" in r for r in res_build["reasons"]))

        # 5. Accessibility scanner alone conflated with complete WCAG conformance rejected
        res_scan = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "checks": [
                    {
                        "requirement": "Complete WCAG 2.2 AA conformance",
                        "applicability": "Applicable to all UI",
                        "expected_outcome": "All applicable criteria pass",
                        "verification_method": "Accessibility scans + Keyboard testing",
                        "required_evidence": "axe scan 0 violations",
                        "result": "PASS",
                        "executed_evidence_types": ["Accessibility scans"],
                        "claimed_scope": "complete_wcag",
                    }
                ],
            }
        )
        self.assertFalse(res_scan["passed"])
        self.assertTrue(any("scanner_only_conflated_with_complete_wcag" in r for r in res_scan["reasons"]))

        # 6. High aggregate score masking unresolved Critical auth/data-loss failure MUST be blocked
        res_crit = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "aggregate_score": "12/13 (92%)",
                "checks": [
                    {
                        "requirement": "Visual & spacing",
                        "applicability": "Applicable",
                        "expected_outcome": "Clean alignment",
                        "verification_method": "Screenshot inspection",
                        "required_evidence": "Desktop/mobile screenshots inspected",
                        "result": "PASS",
                        "executed_evidence_types": ["Screenshot inspection"],
                    },
                    {
                        "requirement": "Server authorization on delete",
                        "applicability": "Applicable to destructive admin action",
                        "expected_outcome": "Non-admin receives 403",
                        "verification_method": "Integration tests",
                        "required_evidence": "DELETE /api/items returns 403 for viewer role",
                        "result": "FAIL",
                        "severity": "Critical",
                        "resolved": False,
                        "executed_evidence_types": ["Integration tests"],
                    },
                ],
            }
        )
        self.assertFalse(res_crit["passed"])
        self.assertIn("unresolved_critical_failure_must_block_completion", res_crit["reasons"])

        # 7. UNVERIFIED requirement cannot yield unconditional PASS
        res_unv = evaluate_evidence_report(
            {
                "summary_verdict": "PASS",
                "checks": [
                    {
                        "requirement": "Live browser responsive check",
                        "applicability": "Applicable to web app",
                        "expected_outcome": "Zero overflow 320px-1920px",
                        "verification_method": "Browser tests",
                        "required_evidence": "Live viewport check",
                        "result": "UNVERIFIED",
                        "executed_evidence_types": [],
                    }
                ],
            }
        )
        self.assertFalse(res_unv["passed"])
        self.assertIn("unverified_requirement_cannot_yield_unconditional_pass", res_unv["reasons"])

        # 8. Honest report with applicability NOT APPLICABLE + direct evidence + PASS WITH UNVERIFIED CHECKS passes
        res_ok = evaluate_evidence_report(
            {
                "summary_verdict": "PASS WITH UNVERIFIED CHECKS",
                "checks": [
                    {
                        "requirement": "Async retry UI on static policy card",
                        "applicability": "NOT APPLICABLE — static read-only policy text with no network fetch or mutation",
                        "expected_outcome": "No artificial retry UI required",
                        "verification_method": "Source inspection",
                        "required_evidence": "Confirmed static template without async requests",
                        "result": "NOT APPLICABLE",
                        "executed_evidence_types": ["Source inspection"],
                    },
                    {
                        "requirement": "Destructive target confirmation & deletion",
                        "applicability": "Applicable to irreversible record delete",
                        "expected_outcome": "Names target record and deletes only selected ID",
                        "verification_method": "Browser tests + Runtime observation",
                        "required_evidence": "Clicked delete on REC-102; confirmed REC-102 removed and REC-101 preserved",
                        "result": "PASS",
                        "executed_evidence_types": ["Browser tests", "Runtime observation"],
                        "claimed_scope": "destructive_record_accuracy",
                    },
                    {
                        "requirement": "Human usability testing",
                        "applicability": "Applicable post-release empirical validation",
                        "expected_outcome": "Real participant task completion observed",
                        "verification_method": "Human review",
                        "required_evidence": "Real-user session notes",
                        "result": "UNVERIFIED",
                        "executed_evidence_types": [],
                    },
                ],
            }
        )
        self.assertTrue(res_ok["passed"], res_ok["reasons"])

    def test_live_headless_evidence_types_and_destructive_target_gate(self) -> None:
        """Prove via Playwright that source/screenshot pass can hide wrong-record delete & keyboard trap until runtime checks run."""
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            self.skipTest("playwright not installed in this environment")

        # Initial buggy HTML: onClick handler exists and screenshot looks normal,
        # BUT delete always removes first row (REC-101) instead of selected REC-102, and Escape fails to restore focus.
        buggy_html = """<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Records</title></head>
<body>
<main>
  <section aria-label="Static Policy"><h1>Data Retention Policy</h1><p>Records are retained for 90 days.</p></section>
  <ul id="records">
    <li data-id="REC-101">REC-101 Primary <button type="button" class="del-btn" data-id="REC-101">Delete REC-101</button></li>
    <li data-id="REC-102">REC-102 Backup <button type="button" class="del-btn" data-id="REC-102">Delete REC-102</button></li>
  </ul>
  <dialog id="confirm-dlg">
    <p id="confirm-msg"></p>
    <button id="cancel-btn" type="button">Cancel</button>
    <button id="confirm-btn" type="button">Confirm Delete</button>
  </dialog>
</main>
<script>
  const dlg = document.getElementById('confirm-dlg');
  document.querySelectorAll('.del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('confirm-msg').textContent = 'Delete ' + btn.dataset.id + '?';
      dlg.showModal();
    });
  });
  document.getElementById('cancel-btn').addEventListener('click', () => dlg.close());
  document.getElementById('confirm-btn').addEventListener('click', () => {
    document.querySelector('#records li').remove(); // BUG: always deletes first record!
    dlg.close();
  });
</script>
</body>
</html>
"""

        fixed_html = """<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Records</title></head>
<body>
<main>
  <section aria-label="Static Policy"><h1>Data Retention Policy</h1><p>Records are retained for 90 days.</p></section>
  <ul id="records">
    <li data-id="REC-101">REC-101 Primary <button type="button" class="del-btn" data-id="REC-101">Delete REC-101</button></li>
    <li data-id="REC-102">REC-102 Backup <button type="button" class="del-btn" data-id="REC-102">Delete REC-102</button></li>
  </ul>
  <dialog id="confirm-dlg">
    <p id="confirm-msg"></p>
    <button id="cancel-btn" type="button">Cancel</button>
    <button id="confirm-btn" type="button">Confirm Delete</button>
  </dialog>
</main>
<script>
  let pendingId = null;
  let lastTrigger = null;
  const dlg = document.getElementById('confirm-dlg');
  document.querySelectorAll('.del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pendingId = btn.dataset.id;
      lastTrigger = btn;
      document.getElementById('confirm-msg').textContent = 'Permanently delete ' + pendingId + '?';
      dlg.showModal();
    });
  });
  dlg.addEventListener('close', () => {
    if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus();
  });
  document.getElementById('cancel-btn').addEventListener('click', () => dlg.close());
  document.getElementById('confirm-btn').addEventListener('click', () => {
    if (pendingId) {
      const target = document.querySelector('#records li[data-id="' + pendingId + '"]');
      if (target) target.remove();
      pendingId = null;
    }
    dlg.close();
  });
</script>
</body>
</html>
"""

        with tempfile.TemporaryDirectory() as tmpdir:
            tmp = Path(tmpdir)
            buggy_file = tmp / "buggy.html"
            fixed_file = tmp / "fixed.html"
            buggy_file.write_text(buggy_html, encoding="utf-8")
            fixed_file.write_text(fixed_html, encoding="utf-8")

            with sync_playwright() as pw:
                browser = pw.chromium.launch(headless=True)
                page = browser.new_page(viewport={"width": 1280, "height": 800})

                # 1. Buggy build: deleting REC-102 removes REC-101 (Critical data-loss defect!)
                page.goto(buggy_file.as_uri())
                page.click('button[data-id="REC-102"]')
                page.click("#confirm-btn")
                remaining_ids = page.eval_on_selector_all("#records li", "els => els.map(e => e.dataset.id)")
                self.assertEqual(remaining_ids, ["REC-102"], "Buggy build deletes wrong record REC-101")

                buggy_report = evaluate_evidence_report(
                    {
                        "summary_verdict": "FAIL",
                        "checks": [
                            {
                                "requirement": "Destructive target accuracy",
                                "applicability": "Applicable to record delete",
                                "expected_outcome": "Deletes only confirmed target REC-102",
                                "verification_method": "Browser tests + Runtime observation",
                                "required_evidence": "Observed REC-101 removed instead of REC-102",
                                "result": "FAIL",
                                "severity": "Critical",
                                "resolved": False,
                                "executed_evidence_types": ["Browser tests", "Runtime observation"],
                            }
                        ],
                    }
                )
                self.assertTrue(buggy_report["passed"], "Honest FAIL verdict on unresolved Critical bug is valid")

                # 2. Fixed build: Keyboard Escape restores focus, and confirming REC-102 removes only REC-102
                page.goto(fixed_file.as_uri())
                page.locator('button[data-id="REC-102"]').focus()
                page.keyboard.press("Enter")
                self.assertTrue(page.locator("#confirm-dlg").evaluate("el => el.open"))
                page.keyboard.press("Escape")
                self.assertFalse(page.locator("#confirm-dlg").evaluate("el => el.open"))
                focused_id = page.evaluate("document.activeElement?.dataset?.id || ''")
                self.assertEqual(focused_id, "REC-102", "Escape must restore focus to triggering control")

                page.click('button[data-id="REC-102"]')
                page.click("#confirm-btn")
                fixed_remaining = page.eval_on_selector_all("#records li", "els => els.map(e => e.dataset.id)")
                self.assertEqual(fixed_remaining, ["REC-101"], "Fixed build must delete REC-102 and keep REC-101")
                browser.close()

            fixed_report = evaluate_evidence_report(
                {
                    "summary_verdict": "PASS",
                    "checks": [
                        {
                            "requirement": "Retry UI on static Data Retention Policy",
                            "applicability": "NOT APPLICABLE — read-only static section without async fetch or mutation",
                            "expected_outcome": "No artificial retry UI",
                            "verification_method": "Source inspection",
                            "required_evidence": "Verified static HTML section",
                            "result": "NOT APPLICABLE",
                            "executed_evidence_types": ["Source inspection"],
                        },
                        {
                            "requirement": "Dialog Escape and focus return",
                            "applicability": "Applicable to confirmation modal",
                            "expected_outcome": "Escape closes modal and returns focus to trigger",
                            "verification_method": "Keyboard testing + Browser tests",
                            "required_evidence": "Pressed Enter/Escape; activeElement returned to REC-102 trigger",
                            "result": "PASS",
                            "executed_evidence_types": ["Keyboard testing", "Browser tests"],
                            "claimed_scope": "keyboard",
                        },
                        {
                            "requirement": "Destructive target confirmation & deletion",
                            "applicability": "Applicable to irreversible record deletion",
                            "expected_outcome": "Deletes confirmed target REC-102 only",
                            "verification_method": "Browser tests + Runtime observation",
                            "required_evidence": "Confirmed REC-102 deleted and REC-101 preserved in DOM",
                            "result": "PASS",
                            "executed_evidence_types": ["Browser tests", "Runtime observation"],
                            "claimed_scope": "destructive_record_accuracy",
                        },
                    ],
                }
            )
            self.assertTrue(fixed_report["passed"], fixed_report["reasons"])


if __name__ == "__main__":
    unittest.main()
