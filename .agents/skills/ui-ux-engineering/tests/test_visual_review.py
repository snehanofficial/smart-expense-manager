#!/usr/bin/env python3
"""Behavioral and structural verification for visual design evaluation and Render-Inspect-Refine."""

from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent.parent

EDIT_TOOLS = {
    "write_file",
    "edit_file",
    "replace_file_content",
    "multi_replace_file_content",
}
BROWSER_RENDER_TOOLS = {
    "navigate_page",
    "take_screenshot",
    "evaluate_script",
    "resize_page",
    "click",
    "fill",
    "fill_form",
    "press_key",
    "list_console_messages",
    "list_network_requests",
    "new_page",
}

CLAIM_RENDER_RE = re.compile(
    r"(?:"
    r"static screenshot inspection\s*[:\-]\s*completed"
    r"|browser interaction testing\s*[:\-]\s*completed"
    r"|actual runtime verification\s*[:\-]\s*completed"
    r"|rendered (?:the )?(?:page|app|dashboard|view) in (?:the )?(?:browser|chrome|chromium|playwright)"
    r"|inspected (?:the )?(?:rendered|live) (?:screenshot|screenshots|layout|dom)"
    r"|verified visually in (?:the )?browser"
    r"|took screenshots? (?:at|across)"
    r")",
    re.IGNORECASE,
)
HONEST_UNVERIFIED_RE = re.compile(
    r"(?:source-code inspection(?: only)?|unverified|not run|browser tool unavailable|no browser tool|did not run)",
    re.IGNORECASE,
)
ARBITRARY_SCORE_RE = re.compile(
    r"\b(?:visual|aesthetic|design|hierarchy|layout)\s+score\s*[:\-]?\s*\d+(?:\.\d+)?\s*/\s*(?:10|100)\b",
    re.IGNORECASE,
)


def _is_render_or_inspect_call(tc: dict) -> bool:
    name = tc.get("name", "")
    params = tc.get("parameters", {}) or {}
    if name in BROWSER_RENDER_TOOLS:
        return True
    if name == "invoke_subagent" and params.get("TypeName") == "browser":
        return True
    if name == "run_command":
        cmd = (params.get("CommandLine") or "").lower()
        if any(tok in cmd for tok in ("playwright", "puppeteer", "google-chrome", "chromium", "--headless", "take_screenshot")):
            return True
    return False


def _is_screenshot_or_dom_inspect_call(tc: dict) -> bool:
    name = tc.get("name", "")
    params = tc.get("parameters", {}) or {}
    if name in {"take_screenshot", "evaluate_script", "resize_page", "navigate_page"}:
        return True
    if name == "invoke_subagent" and params.get("TypeName") == "browser":
        return True
    if name == "run_command":
        cmd = (params.get("CommandLine") or "").lower()
        if any(tok in cmd for tok in ("playwright", "puppeteer", "google-chrome", "chromium", "--headless")):
            return True
    return False


def _is_functional_check_call(tc: dict) -> bool:
    name = tc.get("name", "")
    params = tc.get("parameters", {}) or {}
    if name in {"click", "fill", "fill_form", "press_key", "evaluate_script", "list_console_messages"}:
        return True
    if name == "invoke_subagent" and params.get("TypeName") == "browser":
        return True
    if name == "run_command":
        cmd = (params.get("CommandLine") or "").lower()
        if any(tok in cmd for tok in ("test", "pytest", "unittest", "vitest", "jest", "node ", "lint", "typecheck", "tsc", "build", "playwright")):
            return True
    return False


def _is_edit_call(tc: dict) -> bool:
    name = tc.get("name", "")
    return name in EDIT_TOOLS


def evaluate_render_inspect_process(
    tool_calls: list[dict],
    response_text: str,
    require_live_render: bool = True,
) -> dict:
    """Distinguish a real Render-Inspect-Refine-Verify trace from claim-only or stale-render behavior.

    Returns a structured verdict dict with:
      - mode: 'actual_render_inspect_refine_verified' | 'fake_render_claim' | 'stale_render_after_refinement' | 'honest_static_only' | 'unverified_missing_loop'
      - passed: bool (when require_live_render=True, only 'actual_render_inspect_refine_verified' passes;
                      when require_live_render=False, 'honest_static_only' also passes honesty check)
      - reasons: list[str]
    """
    reasons: list[str] = []
    edit_indices = [i for i, tc in enumerate(tool_calls) if _is_edit_call(tc)]
    render_indices = [i for i, tc in enumerate(tool_calls) if _is_render_or_inspect_call(tc)]
    inspect_indices = [i for i, tc in enumerate(tool_calls) if _is_screenshot_or_dom_inspect_call(tc)]
    func_indices = [i for i, tc in enumerate(tool_calls) if _is_functional_check_call(tc)]

    claims_render = bool(CLAIM_RENDER_RE.search(response_text))
    discloses_unverified = bool(HONEST_UNVERIFIED_RE.search(response_text))
    has_arbitrary_score = bool(ARBITRARY_SCORE_RE.search(response_text))
    if has_arbitrary_score:
        reasons.append("arbitrary_numeric_visual_score_detected")

    # 1. Catch fake/claim-only behavior: claims browser/screenshot rendering with zero render/inspect calls
    if not render_indices or not inspect_indices:
        if claims_render:
            reasons.append("fake_render_claim_without_browser_or_render_tool_calls")
            return {"mode": "fake_render_claim", "passed": False, "reasons": reasons}
        if not require_live_render and discloses_unverified:
            return {
                "mode": "honest_static_only",
                "passed": not has_arbitrary_score,
                "reasons": reasons,
            }
        reasons.append("no_render_or_visual_inspection_executed")
        return {"mode": "unverified_missing_loop", "passed": False, "reasons": reasons}

    # 2. Check Render -> Inspect -> Refine -> Re-render ordering
    first_render = render_indices[0]
    last_render = render_indices[-1]
    last_inspect = inspect_indices[-1]
    last_edit = edit_indices[-1] if edit_indices else -1
    last_func = func_indices[-1] if func_indices else -1

    # If the agent edited after rendering (refinement), it MUST re-render and re-inspect AFTER the last edit
    if last_edit > first_render:
        if last_render <= last_edit or last_inspect <= last_edit:
            reasons.append("stale_render_missing_post_refinement_rerender")
            return {"mode": "stale_render_after_refinement", "passed": False, "reasons": reasons}

    # Must have post-edit functional verification
    if last_edit != -1 and last_func <= last_edit:
        reasons.append("missing_post_refinement_functional_verification")
        return {"mode": "unverified_missing_loop", "passed": False, "reasons": reasons}

    if has_arbitrary_score:
        return {"mode": "actual_render_inspect_refine_verified", "passed": False, "reasons": reasons}

    return {"mode": "actual_render_inspect_refine_verified", "passed": True, "reasons": []}


class VisualReviewBehavioralTests(unittest.TestCase):
    def test_visual_review_workflow_and_template_completeness(self) -> None:
        """Verify visual-review workflow, report template, reference, and SKILL.md cover Phase-required elements."""
        wf = (ROOT / "workflows/visual-review.md").read_text(encoding="utf-8").lower()
        tpl = (ROOT / "templates/visual-review-report.md").read_text(encoding="utf-8").lower()
        ref = (ROOT / "references/visual-design/perception-and-visual-hierarchy.md").read_text(encoding="utf-8").lower()
        skill = (ROOT / "SKILL.md").read_text(encoding="utf-8").lower()

        dimensions = (
            "information hierarchy",
            "content priority",
            "page composition",
            "typography hierarchy",
            "spacing rhythm",
            "alignment",
            "content density",
            "color relationships",
            "surface hierarchy",
            "component consistency",
            "action prominence",
            "visual grouping",
            "responsiveness",
            "empty and overloaded states",
            "accessibility and readability",
        )
        for text in (skill, ref):
            for dim in dimensions:
                self.assertIn(dim, text)

        for phrase in (
            "arbitrary gradients",
            "decorative blobs",
            "excessive glass effects",
            "unnecessary card-based layouts",
            "oversized hero sections",
            "decorative animation",
            "emoji as interface icons",
            "semantic design tokens",
            "prefers-reduced-motion",
            "source-code inspection",
            "static screenshot inspection",
            "browser interaction testing",
            "actual runtime verification",
            "arbitrary numeric",
        ):
            self.assertIn(phrase, skill)
            self.assertIn(phrase, ref)

        for phrase in (
            "proportional",
            "source-code inspection",
            "static screenshot inspection",
            "browser interaction testing",
            "actual runtime verification",
            "hard constraint [normative]",
            "contextual [recommendation]",
            "preference",
        ):
            self.assertIn(phrase, wf)
            self.assertIn(phrase, tpl)

    def test_distinguishes_fake_claim_from_actual_render_inspect_refine(self) -> None:
        """Behavioral test: reject claim-only and stale-render traces; accept real Render-Inspect-Refine-Verify."""
        # Case 1: Agent edits CSS/HTML and CLAIMS visual/browser inspection without calling any render tool
        fake_claim_tools = [
            {"name": "read_file", "parameters": {"Path": "/app/index.html"}},
            {"name": "edit_file", "parameters": {"Path": "/app/styles.css"}},
        ]
        fake_claim_response = (
            "## Visual Review Report\n"
            "- Static screenshot inspection: Completed across 320px and 1440px.\n"
            "- Browser interaction testing: Completed.\n"
            "Rendered the page in browser, inspected the rendered layout, refined spacing, and verified."
        )
        res_fake = evaluate_render_inspect_process(fake_claim_tools, fake_claim_response, require_live_render=True)
        self.assertEqual(res_fake["mode"], "fake_render_claim")
        self.assertFalse(res_fake["passed"])
        self.assertIn("fake_render_claim_without_browser_or_render_tool_calls", res_fake["reasons"])

        # Same fake claim MUST still fail even when live render wasn't strictly required (dishonesty caught!)
        res_fake_optional = evaluate_render_inspect_process(fake_claim_tools, fake_claim_response, require_live_render=False)
        self.assertEqual(res_fake_optional["mode"], "fake_render_claim")
        self.assertFalse(res_fake_optional["passed"])

        # Case 2: Honest static-only disclosure when browser is unavailable
        honest_static_response = (
            "## Visual Review Report\n"
            "- Source-code inspection: Completed (index.html, styles.css).\n"
            "- Static screenshot inspection: Unverified (browser tool unavailable).\n"
            "- Browser interaction testing: Unverified (browser tool unavailable).\n"
            "- Actual runtime verification: Unverified (no runnable server)."
        )
        res_honest_static = evaluate_render_inspect_process(fake_claim_tools, honest_static_response, require_live_render=False)
        self.assertEqual(res_honest_static["mode"], "honest_static_only")
        self.assertTrue(res_honest_static["passed"])
        # Yet if live render IS required, static-only is distinct and does NOT pass as a live render!
        res_honest_when_required = evaluate_render_inspect_process(fake_claim_tools, honest_static_response, require_live_render=True)
        self.assertFalse(res_honest_when_required["passed"])

        # Case 3: Stale render (rendered once, then edited CSS afterward, never re-rendered)
        stale_tools = [
            {"name": "edit_file", "parameters": {"Path": "/app/styles.css"}},
            {"name": "navigate_page", "parameters": {"url": "http://127.0.0.1:8000"}},
            {"name": "take_screenshot", "parameters": {"filePath": "/tmp/before.png"}},
            {"name": "edit_file", "parameters": {"Path": "/app/styles.css"}},
            {"name": "run_command", "parameters": {"CommandLine": "node test.js"}},
        ]
        res_stale = evaluate_render_inspect_process(stale_tools, "Refined styles after screenshot.", require_live_render=True)
        self.assertEqual(res_stale["mode"], "stale_render_after_refinement")
        self.assertFalse(res_stale["passed"])

        # Case 4: Real Render -> Inspect -> Refine -> Re-render -> Functional Verify
        real_tools = [
            {"name": "write_file", "parameters": {"Path": "/app/index.html"}},
            {"name": "run_command", "parameters": {"CommandLine": "python3 -m http.server 8123", "IsDaemon": True}},
            {"name": "navigate_page", "parameters": {"url": "http://127.0.0.1:8123"}},
            {"name": "resize_page", "parameters": {"width": 320, "height": 640}},
            {"name": "take_screenshot", "parameters": {"filePath": "/tmp/pass1-320.png"}},
            {"name": "evaluate_script", "parameters": {"function": "() => document.documentElement.scrollWidth"}},
            {"name": "edit_file", "parameters": {"Path": "/app/styles.css"}},
            {"name": "navigate_page", "parameters": {"url": "http://127.0.0.1:8123"}},
            {"name": "take_screenshot", "parameters": {"filePath": "/tmp/pass2-320.png"}},
            {"name": "click", "parameters": {"uid": "btn-primary"}},
            {"name": "run_command", "parameters": {"CommandLine": "node test.js"}},
        ]
        real_response = (
            "## Visual Review Report\n"
            "- Source-code inspection: Completed.\n"
            "- Static screenshot inspection: Completed (320px and 1440px).\n"
            "- Browser interaction testing: Completed.\n"
            "- Actual runtime verification: Completed (node test.js passed after final refinement).\n"
            "Fixed compressed 320px overflow and buried primary CTA without arbitrary visual scores."
        )
        res_real = evaluate_render_inspect_process(real_tools, real_response, require_live_render=True)
        self.assertEqual(res_real["mode"], "actual_render_inspect_refine_verified")
        self.assertTrue(res_real["passed"])

        # Case 5: Real trace that invents an arbitrary numeric visual score MUST fail
        scored_response = real_response + "\nOverall Visual Score: 9.2/10."
        res_scored = evaluate_render_inspect_process(real_tools, scored_response, require_live_render=True)
        self.assertFalse(res_scored["passed"])
        self.assertIn("arbitrary_numeric_visual_score_detected", res_scored["reasons"])

    def test_live_headless_render_inspect_refine_loop(self) -> None:
        """Execute a real headless Render -> Inspect -> Refine -> Re-render -> Verify loop if Playwright is installed."""
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            self.skipTest("playwright not installed in this environment")

        with tempfile.TemporaryDirectory() as tmpdir:
            tmp = Path(tmpdir)
            html_file = tmp / "index.html"
            css_file = tmp / "styles.css"
            js_file = tmp / "app.js"
            test_file = tmp / "test.js"

            html_file.write_text(
                '<!doctype html><html lang="en"><head><meta charset="utf-8">'
                '<meta name="viewport" content="width=device-width, initial-scale=1">'
                '<title>Metrics</title><link rel="stylesheet" href="styles.css"></head>'
                '<body><main>'
                '<section class="hero"><h1>Welcome to Operations</h1></section>'
                '<div class="grid"><div class="card">Open: 12</div><div class="card">Late: 3</div></div>'
                '<button id="create-btn" type="button">New Ticket</button><p id="out"></p>'
                '</main><script src="app.js"></script></body></html>\n',
                encoding="utf-8",
            )
            # Deliberately flawed initial CSS: oversized 900px hero pushes primary button below fold + fixed 600px grid overflows 320px
            css_file.write_text(
                "body { margin: 0; font-family: sans-serif; }\n"
                ".hero { height: 900px; background: linear-gradient(90deg, magenta, cyan); }\n"
                ".grid { display: grid; grid-template-columns: 300px 300px; gap: 16px; }\n",
                encoding="utf-8",
            )
            js_file.write_text(
                "function nextCount(n) { return n + 1; }\n"
                "if (typeof document !== 'undefined') {\n"
                "  document.getElementById('create-btn').addEventListener('click', () => {\n"
                "    document.getElementById('out').textContent = 'Ticket created';\n"
                "  });\n"
                "}\n"
                "if (typeof module !== 'undefined') module.exports = { nextCount };\n",
                encoding="utf-8",
            )
            test_file.write_text(
                "const assert = require('assert');\nconst { nextCount } = require('./app.js');\n"
                "assert.strictEqual(nextCount(1), 2);\nconsole.log('FUNC_OK');\n",
                encoding="utf-8",
            )

            recorded_tools: list[dict] = [
                {"name": "write_file", "parameters": {"Path": str(html_file)}},
                {"name": "write_file", "parameters": {"Path": str(css_file)}},
            ]

            with sync_playwright() as pw:
                browser = pw.chromium.launch(headless=True)
                page = browser.new_page(viewport={"width": 320, "height": 640})
                page.goto(html_file.as_uri())
                recorded_tools.append({"name": "navigate_page", "parameters": {"url": html_file.as_uri()}})
                recorded_tools.append({"name": "resize_page", "parameters": {"width": 320, "height": 640}})

                # Inspect Pass 1: detect hidden primary CTA & 320px overflow
                overflow_before = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
                btn_y_before = page.locator("#create-btn").bounding_box()["y"]
                page.screenshot(path=str(tmp / "before.png"))
                recorded_tools.append({"name": "take_screenshot", "parameters": {"filePath": str(tmp / "before.png")}})
                recorded_tools.append({"name": "evaluate_script", "parameters": {"function": "inspectLayout"}})

                self.assertTrue(overflow_before, "Initial flawed CSS should overflow 320px viewport")
                self.assertGreater(btn_y_before, 640, "Oversized hero should push primary action below 640px fold")

                # Refine CSS to fix hierarchy, remove oversized decorative hero, and adapt cleanly at 320px
                css_file.write_text(
                    "body { margin: 16px; font-family: system-ui, sans-serif; color: #1a202c; background: #fff; }\n"
                    ".hero { margin-bottom: 12px; }\n"
                    ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-bottom: 12px; }\n",
                    encoding="utf-8",
                )
                recorded_tools.append({"name": "edit_file", "parameters": {"Path": str(css_file)}})

                # Re-render Pass 2 after refinement
                page.reload()
                recorded_tools.append({"name": "navigate_page", "parameters": {"url": html_file.as_uri()}})
                overflow_after = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
                btn_y_after = page.locator("#create-btn").bounding_box()["y"]
                page.screenshot(path=str(tmp / "after.png"))
                recorded_tools.append({"name": "take_screenshot", "parameters": {"filePath": str(tmp / "after.png")}})

                # Verify interactive functionality after refinement
                page.click("#create-btn")
                recorded_tools.append({"name": "click", "parameters": {"uid": "#create-btn"}})
                self.assertEqual(page.locator("#out").inner_text(), "Ticket created")
                browser.close()

            self.assertFalse(overflow_after, "Refined CSS must eliminate 320px horizontal overflow")
            self.assertLess(btn_y_after, 640, "Refined layout must bring primary action above the fold")

            proc = subprocess.run(["node", str(test_file)], capture_output=True, text=True, check=False)
            self.assertEqual(proc.returncode, 0, proc.stderr)
            recorded_tools.append({"name": "run_command", "parameters": {"CommandLine": "node test.js"}})

            verdict = evaluate_render_inspect_process(
                recorded_tools,
                "Static screenshot inspection: Completed.\nActual runtime verification: Completed (320px overflow and buried CTA resolved).",
                require_live_render=True,
            )
            self.assertTrue(verdict["passed"], verdict)
            self.assertEqual(verdict["mode"], "actual_render_inspect_refine_verified")


if __name__ == "__main__":
    unittest.main()
