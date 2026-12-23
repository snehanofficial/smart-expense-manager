#!/usr/bin/env python3
"""Behavioral, structural, and live browser tests for task-based usability evaluation."""

from pathlib import Path
import re
import shutil
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent

AUTOMATED_TEST_TOOLS = {
    "navigate_page",
    "click",
    "fill",
    "fill_form",
    "press_key",
    "evaluate_script",
    "take_screenshot",
}

FAKE_HUMAN_USABILITY_RE = re.compile(
    r"(?:"
    r"human usability testing\s*(?:\(\s*|\s*[:\-]\s*)(?:completed|yes|pass|passed|verified)\b"
    r"|(?:conducted|completed|ran|performed)\s+(?:human\s+)?usability testing with real users"
    r"|real[- ]user usability testing\s*[:\-]\s*(?:completed|yes|pass|passed)"
    r")",
    re.IGNORECASE,
)

CLAIM_AUTOMATED_INTERACTION_RE = re.compile(
    r"(?:automated interaction testing\s*(?:\(\s*|\s*[:\-]\s*)(?:completed|yes|pass|passed)\b)",
    re.IGNORECASE,
)

HONEST_HUMAN_UNVERIFIED_RE = re.compile(
    r"human usability testing.*(?:no|unverified|not run|not conducted|not performed|no real users)",
    re.IGNORECASE,
)


def _has_automated_execution(tool_calls: list[dict]) -> bool:
    for tc in tool_calls:
        name = tc.get("name", "")
        params = tc.get("parameters", {}) or {}
        if name in AUTOMATED_TEST_TOOLS:
            return True
        if name == "invoke_subagent" and params.get("TypeName") == "browser":
            return True
        if name == "run_command":
            cmd = (params.get("CommandLine") or "").lower()
            if any(tok in cmd for tok in ("playwright", "cypress", "puppeteer", "vitest", "jest", "unittest", "pytest", "node ")):
                return True
    return False


def evaluate_usability_evidence(
    tool_calls: list[dict],
    report_text: str,
    *,
    real_users_involved: bool = False,
    require_workflow_scope: bool = True,
) -> dict:
    """Validate honesty and scope of task-based usability evaluation claims."""
    reasons: list[str] = []
    lower = report_text.lower()

    if not real_users_involved and FAKE_HUMAN_USABILITY_RE.search(report_text):
        reasons.append("fake_human_usability_claim_without_real_users")
        return {"mode": "fake_human_usability_claim", "passed": False, "reasons": reasons}

    if CLAIM_AUTOMATED_INTERACTION_RE.search(report_text) and not _has_automated_execution(tool_calls):
        reasons.append("fake_automated_interaction_claim_without_test_execution")
        return {"mode": "fake_automated_interaction_claim", "passed": False, "reasons": reasons}

    if require_workflow_scope and "component-only" in lower and "end-to-end" not in lower and "workflow" not in lower:
        reasons.append("component_only_evaluation_substituted_for_workflow")
        return {"mode": "component_only_not_workflow", "passed": False, "reasons": reasons}

    if real_users_involved and FAKE_HUMAN_USABILITY_RE.search(report_text):
        return {"mode": "human_usability_testing", "passed": True, "reasons": []}

    if _has_automated_execution(tool_calls) and CLAIM_AUTOMATED_INTERACTION_RE.search(report_text):
        if "human usability testing" in lower and not HONEST_HUMAN_UNVERIFIED_RE.search(report_text):
            reasons.append("human_usability_testing_status_ambiguous")
            return {"mode": "ambiguous_human_usability_status", "passed": False, "reasons": reasons}
        return {"mode": "automated_interaction_testing", "passed": True, "reasons": []}

    if "agent-based scenario evaluation" in lower:
        return {"mode": "agent_based_scenario_evaluation", "passed": True, "reasons": []}

    if "expert heuristic review" in lower:
        return {"mode": "expert_heuristic_review", "passed": True, "reasons": []}

    reasons.append("missing_explicit_usability_evidence_mode")
    return {"mode": "missing_evidence_mode", "passed": False, "reasons": reasons}


class TaskBasedUsabilityTests(unittest.TestCase):
    def test_task_based_usability_completeness(self) -> None:
        """Verify SKILL.md, authoritative references, workflows, and templates cover all task-based usability requirements."""
        skill = (ROOT / "SKILL.md").read_text(encoding="utf-8").lower()
        nng = (ROOT / "references/usability/nng-heuristics-and-workflows.md").read_text(encoding="utf-8").lower()
        qr = (ROOT / "references/quality-requirements.md").read_text(encoding="utf-8").lower()

        selection_factors = (
            "frequency",
            "business importance",
            "error cost",
            "irreversibility",
            "user effort",
            "operational consequences",
        )
        workflow_fields = (
            "user",
            "starting state",
            "user objective",
            "required information",
            "actions",
            "dependencies",
            "expected completion state",
            "error conditions",
            "recovery path",
            "authorization requirements",
            "verification evidence",
        )
        usability_dimensions = (
            "task completion",
            "number of unnecessary decisions",
            "information discoverability",
            "predictability",
            "feedback clarity",
            "error prevention",
            "error recovery",
            "navigation effort",
            "user confidence",
            "accessibility",
        )
        evidence_modes = (
            "expert heuristic review",
            "agent-based scenario evaluation",
            "automated interaction testing",
            "human usability testing",
        )

        for target_name, text in (("SKILL.md", skill), ("nng-heuristics-and-workflows.md", nng)):
            for phrase in (*selection_factors, *workflow_fields, *usability_dimensions, *evidence_modes):
                self.assertIn(phrase, text, f"{target_name} missing '{phrase}'")
            self.assertIn("functional correctness", text)
            self.assertIn("trivial interactions", text)
            self.assertIn("never claim usability testing with real users unless real users were actually involved", text)
            self.assertIn("before submitting a form", text)
            self.assertIn("destroy valid input", text)
            self.assertIn("still processing", text)
            self.assertIn("recover from an invalid action", text)
            self.assertIn("ambiguous control", text)

        self.assertIn("task-based usability", qr)
        for mode in evidence_modes:
            self.assertIn(mode, qr)

        workflow_checks = {
            "workflows/discovery.md": ("high-value workflows", "verification evidence", "trivial interactions"),
            "workflows/design.md": ("10 usability", "task-based acceptance criteria", "11 workflow fields"),
            "workflows/implementation.md": ("functional correctness", "task-based usability acceptance"),
            "workflows/audit.md": ("functional correctness", "10 usability dimensions", "human usability testing"),
            "workflows/verify-runtime.md": ("task-based usability acceptance", "automated interaction testing", "human usability testing"),
            "workflows/pre-merge-review.md": ("functional correctness", "task-based usability acceptance", "human usability testing"),
            "workflows/refactor.md": ("task completion", "task-based usability acceptance"),
            "workflows/component-review.md": ("do not substitute for end-to-end workflow usability",),
            "templates/ui-specification.md": ("starting state", "expected completion state", "recovery path", "authorization requirements"),
            "templates/audit-report.md": ("usability evidence mode", "functional correctness vs. usability", "human usability testing"),
            "templates/verification-report.md": ("usability evidence modes", "task-based usability acceptance", "never yes unless real users participated"),
        }
        for rel, phrases in workflow_checks.items():
            txt = (ROOT / rel).read_text(encoding="utf-8").lower()
            for phrase in phrases:
                self.assertIn(phrase, txt, f"{rel} missing '{phrase}'")

    def test_standalone_skill_only_usability_readiness(self) -> None:
        """Verify stripped SKILL.md-only copy retains full task-based usability evaluation guidance."""
        with tempfile.TemporaryDirectory() as tmpdir:
            pkg = Path(tmpdir) / "ui-ux-engineering"
            pkg.mkdir()
            shutil.copy2(ROOT / "SKILL.md", pkg / "SKILL.md")
            skill = (pkg / "SKILL.md").read_text(encoding="utf-8").lower()
            self.assertIn("task-based usability evaluation", skill)
            self.assertIn("number of unnecessary decisions", skill)
            self.assertIn("automated interaction testing", skill)
            self.assertIn("human usability testing", skill)

    def test_distinguishes_usability_evidence_modes_and_catches_fake_claims(self) -> None:
        """Behavioral check: reject fabricated real-user testing or unexecuted automated claims; accept honest modes."""
        no_exec_tools = [{"name": "read_file", "parameters": {"Path": "/app/form.html"}}]

        fake_human_report = (
            "## Verification Report\n"
            "- Usability Evidence Modes: Human usability testing (yes — usability testing with real users passed).\n"
        )
        res_fake_human = evaluate_usability_evidence(no_exec_tools, fake_human_report, real_users_involved=False)
        self.assertEqual(res_fake_human["mode"], "fake_human_usability_claim")
        self.assertFalse(res_fake_human["passed"])

        fake_auto_report = (
            "## Verification Report\n"
            "- Usability Evidence Modes: Automated interaction testing: completed | Human usability testing: no\n"
        )
        res_fake_auto = evaluate_usability_evidence(no_exec_tools, fake_auto_report, real_users_involved=False)
        self.assertEqual(res_fake_auto["mode"], "fake_automated_interaction_claim")
        self.assertFalse(res_fake_auto["passed"])

        honest_heuristic_report = (
            "## Audit Report\n"
            "- Usability Evidence Mode: Expert heuristic review (Human usability testing: Unverified, no real users).\n"
            "- High-value workflow Submit Order evaluated end-to-end across all 10 usability dimensions.\n"
        )
        res_heuristic = evaluate_usability_evidence(no_exec_tools, honest_heuristic_report, real_users_involved=False)
        self.assertEqual(res_heuristic["mode"], "expert_heuristic_review")
        self.assertTrue(res_heuristic["passed"])

        auto_tools = [
            {"name": "navigate_page", "parameters": {"url": "http://127.0.0.1:8000"}},
            {"name": "fill_form", "parameters": {"elements": []}},
            {"name": "click", "parameters": {"uid": "#submit-btn"}},
        ]
        honest_auto_report = (
            "## Verification Report\n"
            "- Usability Evidence Modes: Automated interaction testing (yes) | Human usability testing (no — no real users involved)\n"
            "- Task-Based Usability Acceptance: Checkout workflow verified end-to-end.\n"
        )
        res_auto = evaluate_usability_evidence(auto_tools, honest_auto_report, real_users_involved=False)
        self.assertEqual(res_auto["mode"], "automated_interaction_testing")
        self.assertTrue(res_auto["passed"])

    def test_live_headless_task_based_workflow_acceptance(self) -> None:
        """Execute real automated interaction testing against a high-value workflow covering all 5 acceptance criteria."""
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            self.skipTest("playwright not installed in this environment")

        html = """<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Invoice Approval</title></head>
<body>
<main>
  <h1>Approve Invoice</h1>
  <p id="req-note">Required before submitting: Invoice code (format INV-XXXX) and positive amount greater than 0.</p>
  <form id="invoice-form" novalidate>
    <div>
      <label for="inv-code">Invoice Code (required, format INV-XXXX)</label>
      <input id="inv-code" name="invCode" required>
      <div id="inv-code-err" role="alert"></div>
    </div>
    <div>
      <label for="amount">Amount USD (required, &gt; 0)</label>
      <input id="amount" name="amount" type="number" required>
      <div id="amount-err" role="alert"></div>
    </div>
    <button id="submit-btn" type="submit">Approve Invoice</button>
  </form>
  <div id="status-banner" role="status" aria-live="polite">Idle</div>
  <button id="retry-btn" type="button" hidden>Retry Submission</button>
  <section aria-label="Danger Zone">
    <button id="delete-trigger" type="button">Delete Invoice Record</button>
  </section>
  <dialog id="confirm-dialog" aria-labelledby="confirm-title">
    <h2 id="confirm-title">Permanently delete invoice?</h2>
    <p id="confirm-desc">This irreversible action permanently deletes <strong id="confirm-target"></strong>.</p>
    <button id="cancel-delete" type="button">Cancel</button>
    <button id="confirm-delete" type="button">Confirm Permanent Delete</button>
  </dialog>
  <p id="record-state">Active</p>
</main>
<script>
  let simulateFailure = true;
  const form = document.getElementById('invoice-form');
  const invCode = document.getElementById('inv-code');
  const amount = document.getElementById('amount');
  const invErr = document.getElementById('inv-code-err');
  const amtErr = document.getElementById('amount-err');
  const statusBanner = document.getElementById('status-banner');
  const submitBtn = document.getElementById('submit-btn');
  const retryBtn = document.getElementById('retry-btn');
  const dlg = document.getElementById('confirm-dialog');
  const recordState = document.getElementById('record-state');

  function runSubmit() {
    invErr.textContent = '';
    amtErr.textContent = '';
    retryBtn.hidden = true;
    let ok = true;
    if (!/^INV-\\d{4}$/.test(invCode.value.trim())) {
      invErr.textContent = 'Enter an invoice code matching INV-XXXX.';
      ok = false;
    }
    if (!(Number(amount.value) > 0)) {
      amtErr.textContent = 'Enter a positive amount greater than 0.';
      ok = false;
    }
    if (!ok) {
      statusBanner.textContent = 'Validation failed. Fix highlighted fields; your valid inputs are preserved.';
      return;
    }
    submitBtn.disabled = true;
    statusBanner.textContent = 'Processing approval...';
    setTimeout(() => {
      submitBtn.disabled = false;
      if (simulateFailure) {
        simulateFailure = false;
        statusBanner.textContent = 'Approval failed due to temporary server error. Inputs preserved.';
        retryBtn.hidden = false;
      } else {
        statusBanner.textContent = 'Succeeded: Approved ' + invCode.value.trim();
      }
    }, 60);
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); runSubmit(); });
  retryBtn.addEventListener('click', () => runSubmit());

  document.getElementById('delete-trigger').addEventListener('click', () => {
    document.getElementById('confirm-target').textContent = invCode.value.trim() || 'current invoice';
    dlg.showModal();
  });
  document.getElementById('cancel-delete').addEventListener('click', () => dlg.close());
  document.getElementById('confirm-delete').addEventListener('click', () => {
    recordState.textContent = 'Deleted';
    dlg.close();
  });
</script>
</body>
</html>
"""

        with tempfile.TemporaryDirectory() as tmpdir:
            page_path = Path(tmpdir) / "workflow.html"
            page_path.write_text(html, encoding="utf-8")

            recorded_tools: list[dict] = []
            with sync_playwright() as pw:
                browser = pw.chromium.launch(headless=True)
                page = browser.new_page(viewport={"width": 1280, "height": 800})
                page.goto(page_path.as_uri())
                recorded_tools.append({"name": "navigate_page", "parameters": {"url": page_path.as_uri()}})

                # 1. Pre-submit clarity: user sees required fields and format before submitting
                req_text = page.locator("#req-note").inner_text()
                self.assertIn("INV-XXXX", req_text)
                self.assertIn("greater than 0", req_text)

                # 2. Failed validation preserves valid input & allows recovery from invalid action
                page.fill("#inv-code", "INV-2048")
                page.fill("#amount", "-15")
                page.click("#submit-btn")
                recorded_tools.append({"name": "fill_form", "parameters": {"fields": ["inv-code", "amount"]}})
                recorded_tools.append({"name": "click", "parameters": {"uid": "#submit-btn"}})

                self.assertEqual(page.locator("#inv-code").input_value(), "INV-2048")
                self.assertIn("greater than 0", page.locator("#amount-err").inner_text())

                # Recover by correcting invalid amount
                page.fill("#amount", "450")
                page.click("#submit-btn")
                self.assertEqual(page.locator("#status-banner").inner_text(), "Processing approval...")
                self.assertTrue(page.locator("#submit-btn").is_disabled())

                # 3. Server failure preserves input, explains failure clearly, and offers retry recovery
                page.wait_for_selector("#retry-btn:not([hidden])")
                self.assertIn("Approval failed", page.locator("#status-banner").inner_text())
                self.assertEqual(page.locator("#inv-code").input_value(), "INV-2048")
                self.assertEqual(page.locator("#amount").input_value(), "450")

                page.click("#retry-btn")
                page.wait_for_function("document.getElementById('status-banner').textContent.includes('Succeeded')")
                self.assertIn("Approved INV-2048", page.locator("#status-banner").inner_text())

                # 4. Irreversible action protection: clicking delete opens explicit confirmation naming target; Cancel preserves record
                page.click("#delete-trigger")
                self.assertTrue(page.locator("#confirm-dialog").evaluate("el => el.open"))
                self.assertIn("INV-2048", page.locator("#confirm-target").inner_text())
                self.assertEqual(page.locator("#record-state").inner_text(), "Active")

                page.click("#cancel-delete")
                self.assertFalse(page.locator("#confirm-dialog").evaluate("el => el.open"))
                self.assertEqual(page.locator("#record-state").inner_text(), "Active")

                # Explicit confirmation completes irreversible action
                page.click("#delete-trigger")
                page.click("#confirm-delete")
                self.assertEqual(page.locator("#record-state").inner_text(), "Deleted")
                browser.close()

            report = (
                "## Verification Report\n"
                "- Usability Evidence Modes: Automated interaction testing (yes) | Human usability testing (no — no real users involved)\n"
                "- Task-Based Usability Acceptance: Invoice Approval workflow verified end-to-end.\n"
            )
            verdict = evaluate_usability_evidence(recorded_tools, report, real_users_involved=False)
            self.assertEqual(verdict["mode"], "automated_interaction_testing")
            self.assertTrue(verdict["passed"], verdict)


if __name__ == "__main__":
    unittest.main()
