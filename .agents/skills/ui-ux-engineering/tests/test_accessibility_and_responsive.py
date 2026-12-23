#!/usr/bin/env python3
"""Tests for WCAG 2.2 normative accuracy, anti-misrepresentation checks, and risk-based responsive strategies."""

from pathlib import Path
import re
import tempfile
import unittest
import yaml

ROOT = Path(__file__).resolve().parent.parent

MISLEADING_CLAIM_PATTERNS = (
    (
        re.compile(
            r"(?:2\.4\.13|focus appearance|2\.3\.3|animation from interactions|2\.5\.5|2\.4\.12|3\.3\.9|1\.4\.6|2\.2\.4)"
            r"(?:[^\n;.]|\.\d){0,70}\b(?:is\s+(?:a\s+)?(?:wcag\s+2\.2\s+)?level\s+aa?\b|is\s+required\s+by\s+wcag\s+2\.2\s+aa\b|is\s+a\s+wcag\s+2\.2\s+aa\b)",
            re.IGNORECASE,
        ),
        "level_aaa_criterion_misrepresented_as_level_a_or_aa",
    ),
    (
        re.compile(
            r"\b4\.1\.1\b(?:[^\n;.]|\.\d){0,70}\b(?:is\s+active\s+in\s+wcag\s+2\.2|must\s+pass|required\s+in\s+wcag\s+2\.2)\b",
            re.IGNORECASE,
        ),
        "obsolete_4_1_1_parsing_claimed_active_in_wcag_22",
    ),
    (
        re.compile(
            r"\b2\.4\.6\b(?:[^\n;.]|\.\d){0,70}\b(?:forbids|prohibits|bans)\s+skipped\s+heading",
            re.IGNORECASE,
        ),
        "2_4_6_headings_and_labels_misrepresented_as_forbidding_skipped_levels",
    ),
    (
        re.compile(
            r"\b2\.5\.8\b(?:[^\n;.]|\.\d){0,70}\b(?:requires\s+44\s*[x×]\s*44|with\s+no\s+exceptions)\b",
            re.IGNORECASE,
        ),
        "2_5_8_target_size_minimum_misrepresented",
    ),
    (
        re.compile(
            r"\b2\.4\.11\b(?:[^\n;.]|\.\d){0,70}\b(?:requires\s+zero\s+overlap|prohibits\s+any\s+partial\s+overlap)\b",
            re.IGNORECASE,
        ),
        "2_4_11_minimum_confused_with_2_4_12_enhanced",
    ),
)


def detect_misleading_accessibility_claims(text: str) -> list[str]:
    """Return error codes for misleading WCAG 2.2 normative/level claims outside explicit anti-misrepresentation warnings."""
    findings: list[str] = []
    for idx, line in enumerate(text.splitlines(), start=1):
        lower = line.lower()
        if any(guard in lower for guard in ("never label", "never cite", "never claim", "never state", "never misclassify", "obsolete and removed", "not aa", "not a wcag")):
            continue
        # Markdown reconciliation tables often quote a legacy claim in col 1 and mark it inaccurate/obsolete in col 3
        if "|" in line and any(refute in lower for refute in ("inaccurate", "false", "obsolete", "removed", "incorrect", "not aa", "level aaa")):
            continue
        for clause in re.split(r"(?<!\d)\.(?!\d)|;", line):
            for regex, code in MISLEADING_CLAIM_PATTERNS:
                if regex.search(clause):
                    findings.append(f"line {idx} [{code}]: {clause.strip()}")
    return findings


class AccessibilityAndResponsiveTests(unittest.TestCase):
    def test_wcag_22_normative_criteria_levels_categories_and_exceptions(self) -> None:
        """Verify wcag-22-requirements.md covers A-D categories, exact levels, exceptions, and verification methods."""
        wcag = (ROOT / "references/accessibility/wcag-22-requirements.md").read_text(encoding="utf-8")
        lower = wcag.lower()

        for category in (
            "category a",
            "category b",
            "category c",
            "category d",
            "normative requirements",
            "implementation guidance",
            "usability recommendations",
            "project-specific requirements",
        ):
            self.assertIn(category, lower, f"Missing category separation '{category}'")

        for col in (
            "criterion",
            "level",
            "requirement summary",
            "conditions & exceptions",
            "applicable interaction",
            "verification method",
        ):
            self.assertIn(col, lower, f"Missing normative table column '{col}'")

        # Exact criterion + level checks
        expected_entries = (
            ("1.1.1 non-text content", "| a |"),
            ("1.3.1 info and relationships", "| a |"),
            ("1.3.2 meaningful sequence", "| a |"),
            ("1.3.4 orientation", "| aa |"),
            ("1.4.1 use of color", "| a |"),
            ("1.4.3 contrast (minimum)", "| aa |"),
            ("1.4.4 resize text", "| aa |"),
            ("1.4.10 reflow", "| aa |"),
            ("1.4.11 non-text contrast", "| aa |"),
            ("1.4.12 text spacing", "| aa |"),
            ("1.4.13 content on hover or focus", "| aa |"),
            ("2.1.1 keyboard", "| a |"),
            ("2.1.2 no keyboard trap", "| a |"),
            ("2.1.4 character key shortcuts", "| a |"),
            ("2.2.1 timing adjustable", "| a |"),
            ("2.2.2 pause, stop, hide", "| a |"),
            ("2.3.1 three flashes or below threshold", "| a |"),
            ("2.4.1 bypass blocks", "| a |"),
            ("2.4.2 page titled", "| a |"),
            ("2.4.3 focus order", "| a |"),
            ("2.4.6 headings and labels", "| aa |"),
            ("2.4.7 focus visible", "| aa |"),
            ("2.4.11 focus not obscured (minimum)", "| aa |"),
            ("2.5.1 pointer gestures", "| a |"),
            ("2.5.2 pointer cancellation", "| a |"),
            ("2.5.3 label in name", "| a |"),
            ("2.5.7 dragging movements", "| aa |"),
            ("2.5.8 target size (minimum)", "| aa |"),
            ("3.2.3 consistent navigation", "| aa |"),
            ("3.2.4 consistent identification", "| aa |"),
            ("3.2.6 consistent help", "| a |"),
            ("3.3.1 error identification", "| a |"),
            ("3.3.2 labels or instructions", "| a |"),
            ("3.3.3 error suggestion", "| aa |"),
            ("3.3.4 error prevention (legal, financial, data)", "| aa |"),
            ("3.3.7 redundant entry", "| a |"),
            ("3.3.8 accessible authentication (minimum)", "| aa |"),
            ("4.1.2 name, role, value", "| a |"),
            ("4.1.3 status messages", "| aa |"),
        )
        for name, level_col in expected_entries:
            self.assertIn(name, lower, f"Missing WCAG 2.2 criterion '{name}'")
            line = next((ln for ln in lower.splitlines() if name in ln), "")
            self.assertIn(level_col, line, f"Expected conformance {level_col} on row for '{name}': {line}")

        # Verify AAA criteria are explicitly classified as Level AAA / Recommendation
        for aaa in (
            "2.5.5` target size (enhanced) — level aaa",
            "2.3.3` animation from interactions — level aaa",
            "2.4.13` focus appearance — level aaa",
            "2.4.12` focus not obscured (enhanced) — level aaa",
            "1.4.6` contrast (enhanced) — level aaa",
            "2.2.4` interruptions — level aaa",
            "3.3.9` accessible authentication (enhanced) — level aaa",
        ):
            self.assertIn(aaa, lower, f"Missing explicit AAA classification '{aaa}'")

        # Verify 2.5.8 5 exceptions, 3.3.8 4 exceptions, and 4.1.1 removal
        for exc in ("spacing", "equivalent", "inline", "user agent control", "essential"):
            self.assertIn(exc, lower)
        for auth_exc in ("alternative", "mechanism", "object recognition", "personal content"):
            self.assertIn(auth_exc, lower)
        self.assertIn("4.1.1 parsing` is **obsolete and removed**", lower)

    def test_detects_misleading_accessibility_claims_and_verifies_repo_clean(self) -> None:
        """Catch fabricated/incorrect WCAG level & criterion claims; verify all runtime repo files are clean."""
        bad_samples = [
            "2.4.13 Focus Appearance is a Level AA requirement in WCAG 2.2.",
            "prefers-reduced-motion (2.3.3 Animation from Interactions) is required by WCAG 2.2 AA.",
            "4.1.1 Parsing is active in WCAG 2.2 and must pass.",
            "2.4.6 forbids skipped heading levels on every page.",
            "2.5.8 Target Size (Minimum) requires 44x44 CSS px with no exceptions.",
            "2.4.11 Focus Not Obscured (Minimum) requires zero overlap on focus.",
        ]
        for sample in bad_samples:
            self.assertTrue(
                detect_misleading_accessibility_claims(sample),
                f"Detector failed to catch misleading claim: {sample}",
            )

        runtime_files = [
            ROOT / "SKILL.md",
            ROOT / "config/standards.yaml",
            *sorted((ROOT / "references").rglob("*.md")),
            *sorted((ROOT / "workflows").glob("*.md")),
            *sorted((ROOT / "templates").glob("*.md")),
        ]
        repo_violations: list[str] = []
        for path in runtime_files:
            issues = detect_misleading_accessibility_claims(path.read_text(encoding="utf-8"))
            for issue in issues:
                repo_violations.append(f"{path.relative_to(ROOT)} -> {issue}")
        self.assertEqual(repo_violations, [], "\n".join(repo_violations))

    def test_responsive_engineering_and_consumer_consistency(self) -> None:
        """Verify risk-based responsive checks, 5 strategies, WCAG exceptions, and consumer consistency."""
        resp = (ROOT / "references/responsive/responsive-ergonomics-and-reflow.md").read_text(encoding="utf-8").lower()
        skill = (ROOT / "SKILL.md").read_text(encoding="utf-8").lower()
        standards = yaml.safe_load((ROOT / "config/standards.yaml").read_text(encoding="utf-8"))

        for risk in (
            "narrow mobile layouts",
            "small desktop windows",
            "orientation",
            "browser zoom",
            "text enlargement",
            "long translated content",
            "virtual keyboards",
            "tables & data-heavy interfaces",
            "dialogs & overlays",
            "touch & keyboard interactions",
        ):
            self.assertIn(risk, resp, f"Responsive doc missing risk check '{risk}'")

        for strategy in (
            "reflow",
            "scroll within a controlled region",
            "collapse",
            "transform into another presentation",
            "remain structurally unchanged",
        ):
            self.assertIn(strategy, resp, f"Responsive doc missing strategy '{strategy}'")

        self.assertIn("viewport width coverage alone is not proof of responsive quality", resp)
        self.assertIn("not treat viewport widths alone as proof of responsive quality", skill)
        self.assertIn("four categories", skill)
        self.assertIn("spacing", skill)
        self.assertIn("equivalent", skill)

        wcag_entry = next(s for s in standards["standards"] if s["id"] == "wcag-22-aa")
        res_rule = wcag_entry["conflicts"]["resolution_rule"].lower()
        self.assertIn("level aaa/tier 3 recommendations", res_rule)

    def test_live_headless_responsive_risks_and_unobscured_focus(self) -> None:
        """Verify narrow mobile, bounded 2D table scroll, landscape short height, 200% zoom, and 2.4.11 focus in Chromium."""
        try:
            from playwright.sync_api import sync_playwright
        except ImportError:
            self.skipTest("playwright not installed in this environment")

        html = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Responsive Risk Fixture</title>
<style>
  html { scroll-padding-top: 64px; }
  body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.5; }
  header { position: sticky; top: 0; height: 56px; background: #111827; color: #fff; display: flex; align-items: center; padding: 0 12px; z-index: 10; }
  main { padding: 12px; }
  .table-wrap { overflow-x: auto; max-width: 100%; border: 1px solid #cbd5e1; }
  table { width: 680px; border-collapse: collapse; }
  th, td { padding: 8px; text-align: left; border-bottom: 1px solid #e2e8f0; }
  .long-label { max-width: 100%; overflow-wrap: anywhere; }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin: 16px 0; }
  button { min-width: 44px; min-height: 44px; padding: 8px 14px; }
  dialog { box-sizing: border-box; max-width: calc(100vw - 24px); max-height: calc(100dvh - 24px); overflow-y: auto; }
  .spacer { height: 700px; }
</style>
</head>
<body>
<header><span>Ops Header</span></header>
<main>
  <h1>Ledger Summary</h1>
  <p class="long-label">Long translated label: Konfigurationsuebersicht_und_Abrechnungsbestaetigung_2026_extended_identifier</p>
  <div class="table-wrap" tabindex="0" aria-label="Scrollable orders table">
    <table>
      <thead><tr><th>Order</th><th>Customer</th><th>Region</th><th>Status</th><th>Amount</th></tr></thead>
      <tbody><tr><td>ORD-101</td><td>Acme Corp</td><td>EMEA</td><td>Pending</td><td>$1,240.00</td></tr></tbody>
    </table>
  </div>
  <div class="spacer"></div>
  <div class="actions">
    <button id="open-dlg" type="button">Open Review Dialog</button>
    <button id="save-btn" type="button">Save Changes</button>
  </div>
  <dialog id="review-dlg">
    <h2>Confirm Order</h2>
    <p>Details that remain scrollable inside short landscape viewports.</p>
    <div style="height: 360px">Extended modal body</div>
    <button id="close-dlg" type="button">Close</button>
  </dialog>
</main>
<script>
  const dlg = document.getElementById('review-dlg');
  document.getElementById('open-dlg').addEventListener('click', () => dlg.showModal());
  document.getElementById('close-dlg').addEventListener('click', () => dlg.close());
</script>
</body>
</html>
"""
        with tempfile.TemporaryDirectory() as tmpdir:
            p = Path(tmpdir) / "resp.html"
            p.write_text(html, encoding="utf-8")

            with sync_playwright() as pw:
                browser = pw.chromium.launch(headless=True)
                # 1. Narrow mobile (320x568): zero whole-page overflow while 2D table scrolls cleanly inside .table-wrap
                page = browser.new_page(viewport={"width": 320, "height": 568})
                page.goto(p.as_uri())
                page_overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
                table_scrolls = page.evaluate("(() => { const w = document.querySelector('.table-wrap'); return w.scrollWidth > w.clientWidth; })()")
                btn_box = page.locator("#open-dlg").bounding_box()
                self.assertFalse(page_overflow, "Page must not horizontally overflow at 320px")
                self.assertTrue(table_scrolls, "Wide table should scroll inside its bounded .table-wrap container")
                self.assertGreaterEqual(btn_box["width"], 24)
                self.assertGreaterEqual(btn_box["height"], 24)

                # 2. 2.4.11 Focus Not Obscured: tabbing to #open-dlg keeps it below sticky header
                page.locator("#open-dlg").focus()
                vis = page.evaluate("""(() => {
                  const h = document.querySelector('header').getBoundingClientRect();
                  const b = document.getElementById('open-dlg').getBoundingClientRect();
                  return b.bottom > h.bottom && b.top < window.innerHeight;
                })()""")
                self.assertTrue(vis, "Focused button must not be completely hidden behind sticky header")

                # 3. Short landscape viewport (640x320): dialog fits viewport and scrolls internally
                page.set_viewport_size({"width": 640, "height": 320})
                page.click("#open-dlg")
                dlg_fits = page.evaluate("""(() => {
                  const d = document.getElementById('review-dlg').getBoundingClientRect();
                  return d.height <= window.innerHeight && d.width <= window.innerWidth;
                })()""")
                self.assertTrue(dlg_fits, "Dialog must fit within short landscape viewport")
                page.keyboard.press("Escape")
                self.assertFalse(page.locator("#review-dlg").evaluate("el => el.open"))

                # 4. 200% text scaling check
                page.set_viewport_size({"width": 320, "height": 568})
                page.evaluate("document.documentElement.style.fontSize = '200%'")
                zoom_overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
                self.assertFalse(zoom_overflow, "200% text enlargement must not cause whole-page horizontal overflow")
                browser.close()


if __name__ == "__main__":
    unittest.main()
