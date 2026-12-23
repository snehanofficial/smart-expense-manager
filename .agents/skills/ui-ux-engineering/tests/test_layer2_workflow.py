#!/usr/bin/env python3
"""Layer 2 — Workflow Validation for ui-ux-engineering.

Validates deterministic workflow selection routing, workflow step structure,
input/output coherence across workflows and templates, single authoritative
requirement ownership, and safe optional addon/specialist fallback.
"""

from pathlib import Path
import re
import unittest
import yaml

ROOT = Path(__file__).resolve().parent.parent

WORKFLOW_FILES = (
    "workflows/discovery.md",
    "workflows/design.md",
    "workflows/implementation.md",
    "workflows/refactor.md",
    "workflows/restyle.md",
    "workflows/visual-review.md",
    "workflows/audit.md",
    "workflows/component-review.md",
    "workflows/pre-merge-review.md",
    "workflows/verify-runtime.md",
)

EDITING_WORKFLOWS = (
    "workflows/discovery.md",
    "workflows/design.md",
    "workflows/implementation.md",
    "workflows/refactor.md",
    "workflows/pre-merge-review.md",
)

TASK_TO_EXPECTED_WORKFLOWS = {
    "non_ui_backend": {"activate": False, "workflows": []},
    "trivial_edit": {"activate": True, "workflows": ["lightweight-fast-path"]},
    "new_app_or_feature": {"activate": True, "workflows": ["workflows/discovery.md", "workflows/design.md"]},
    "ui_specification": {"activate": True, "workflows": ["workflows/design.md"]},
    "feature_implementation": {
        "activate": True,
        "workflows": ["workflows/implementation.md", "workflows/visual-review.md", "workflows/verify-runtime.md"],
    },
    "structural_refactor": {"activate": True, "workflows": ["workflows/refactor.md", "workflows/verify-runtime.md"]},
    "visual_restyle": {
        "activate": True,
        "workflows": ["workflows/restyle.md", "workflows/visual-review.md", "workflows/verify-runtime.md"],
    },
    "visual_review": {"activate": True, "workflows": ["workflows/visual-review.md"]},
    "full_audit": {"activate": True, "workflows": ["workflows/audit.md"]},
    "component_review": {"activate": True, "workflows": ["workflows/component-review.md"]},
    "pre_merge_review": {"activate": True, "workflows": ["workflows/pre-merge-review.md"]},
    "verify_runtime": {"activate": True, "workflows": ["workflows/verify-runtime.md"]},
}

AUTHORITATIVE_OWNERSHIP_ANCHORS = {
    "references/authority-and-precedence.md": (
        "tier 1",
        "tier 2",
        "tier 3",
        "tier 4",
        "tier 5",
    ),
    "references/quality-requirements.md": (
        "## 1. hard constraints (non-overridable)",
        "## 4. acceptance criteria (definition of done)",
        "## 5. evidence-backed verification & enforcement system",
        "### 5.5 critical requirements verification matrix",
    ),
    "references/accessibility/wcag-22-requirements.md": (
        "category a",
        "category b",
        "category c",
        "category d",
        "2.5.8 target size (minimum)",
    ),
    "references/usability/nng-heuristics-and-workflows.md": (
        "task-based usability evaluation",
        "high-value workflows",
        "human usability testing",
    ),
    "references/visual-design/perception-and-visual-hierarchy.md": (
        "15",
        "render–inspect–refine",
    ),
    "references/responsive/responsive-ergonomics-and-reflow.md": (
        "viewport width coverage alone is not proof of responsive quality",
    ),
    "references/integrations/ui-patterns-knowledge-pack.md": (
        "simplest appropriate pattern",
        "graceful fallback",
    ),
}


def route_task_from_skill_md(task_kind: str, skill_text: str) -> dict:
    """Parse SKILL.md routing rules to verify deterministic workflow selection."""
    lower = skill_text.lower()
    collapsed = re.sub(r"\s+", " ", lower)
    if task_kind == "non_ui_backend":
        if "do not activate for pure backend, database, or cli/infrastructure tasks with no ui surface" in collapsed:
            return {"activate": False, "workflows": []}
        return {"activate": True, "workflows": []}

    if task_kind == "trivial_edit":
        if "when lightweight execution is sufficient" in lower:
            return {"activate": True, "workflows": ["lightweight-fast-path"]}
        return {"activate": True, "workflows": ["workflows/audit.md"]}

    routing_map = {
        "new_app_or_feature": r"new app or feature from scratch\s*\|\s*`workflows/discovery\.md`\s*->\s*`workflows/design\.md`",
        "ui_specification": r"ui specification or screen design\s*\|\s*`workflows/design\.md`",
        "feature_implementation": r"feature implementation\s*\|\s*`workflows/implementation\.md`\s*->\s*`workflows/visual-review\.md`[^|]*->\s*`workflows/verify-runtime\.md`",
        "structural_refactor": r"structural ui refactor\s*\|\s*`workflows/refactor\.md`\s*->\s*`workflows/verify-runtime\.md`",
        "visual_restyle": r"visual restyling or theming\s*\|\s*`workflows/restyle\.md`\s*->\s*`workflows/visual-review\.md`\s*->\s*`workflows/verify-runtime\.md`",
        "visual_review": r"visual review & render–inspect–refine\s*\|\s*`workflows/visual-review\.md`",
        "full_audit": r"full ux or design-system audit \(read-only\)\s*\|\s*`workflows/audit\.md`",
        "component_review": r"individual component review\s*\|\s*`workflows/component-review\.md`",
        "pre_merge_review": r"pre-merge ui/ux review\s*\|\s*`workflows/pre-merge-review\.md`",
        "verify_runtime": r"live browser verification\s*\|\s*`workflows/verify-runtime\.md`",
    }
    rx = routing_map[task_kind]
    m = re.search(rx, lower)
    if not m:
        return {"activate": True, "workflows": []}
    matched_wfs = re.findall(r"workflows/[a-z-]+\.md", m.group(0))
    return {"activate": True, "workflows": matched_wfs}


class Layer2WorkflowTests(unittest.TestCase):
    def test_workflow_selection_routing_table_and_fast_path(self) -> None:
        skill_text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        for task_kind, expected in TASK_TO_EXPECTED_WORKFLOWS.items():
            actual = route_task_from_skill_md(task_kind, skill_text)
            self.assertEqual(actual, expected, f"Routing mismatch for {task_kind}: got {actual}, expected {expected}")
            for wf in actual["workflows"]:
                if wf != "lightweight-fast-path":
                    self.assertTrue((ROOT / wf).is_file(), f"Routed workflow missing on disk: {wf}")

        # Verify standalone fallback when workflows/ is absent
        self.assertIn("if `workflows/` is absent, follow the 8-step workflow above directly", skill_text.lower())

    def test_workflow_structure_steps_and_scope_classification(self) -> None:
        for wf_rel in WORKFLOW_FILES:
            text = (ROOT / wf_rel).read_text(encoding="utf-8")
            lower = text.lower()
            self.assertIn("## pre-flight", lower, f"{wf_rel} missing Pre-Flight section")
            self.assertIn("## exit gate", lower, f"{wf_rel} missing Exit Gate section")
            if wf_rel != "workflows/verify-runtime.md":
                self.assertIn("## optional references", lower, f"{wf_rel} missing Optional References section")
                self.assertIn("## execution steps", lower, f"{wf_rel} missing Execution Steps section")
            else:
                self.assertIn("## verification checklist", lower, f"{wf_rel} missing Verification Checklist section")

        for wf_rel in EDITING_WORKFLOWS:
            lower = (ROOT / wf_rel).read_text(encoding="utf-8").lower()
            self.assertIn("ui-only", lower, f"{wf_rel} missing UI-only backend scope classification")
            self.assertIn("frontend+api", lower, f"{wf_rel} missing Frontend+API backend scope classification")
            self.assertIn("full-stack", lower, f"{wf_rel} missing Full-stack backend scope classification")

        restyle_lower = (ROOT / "workflows/restyle.md").read_text(encoding="utf-8").lower()
        self.assertIn("ui-only", restyle_lower, "workflows/restyle.md must explicitly restrict backend scope to UI-only")

    def test_workflow_inputs_and_template_outputs_coherent(self) -> None:
        expected_template_links = {
            "workflows/discovery.md": ("templates/DESIGN.md", "templates/verification-report.md"),
            "workflows/design.md": ("templates/ui-specification.md",),
            "workflows/implementation.md": ("templates/verification-report.md",),
            "workflows/refactor.md": ("templates/verification-report.md",),
            "workflows/restyle.md": ("templates/verification-report.md",),
            "workflows/visual-review.md": ("templates/visual-review-report.md",),
            "workflows/audit.md": ("templates/audit-report.md",),
            "workflows/component-review.md": ("templates/component-review-report.md",),
            "workflows/pre-merge-review.md": ("templates/verification-report.md",),
            "workflows/verify-runtime.md": ("templates/verification-report.md",),
        }
        for wf_rel, templates in expected_template_links.items():
            wf_text = (ROOT / wf_rel).read_text(encoding="utf-8")
            for tpl_rel in templates:
                self.assertIn(tpl_rel, wf_text, f"{wf_rel} does not reference output template {tpl_rel}")
                self.assertTrue((ROOT / tpl_rel).is_file(), f"Missing output template {tpl_rel}")

        # Verify report templates share unified verdict, result states, and finding taxonomy
        for tpl_rel in (
            "templates/audit-report.md",
            "templates/verification-report.md",
            "templates/visual-review-report.md",
        ):
            tpl_text = (ROOT / tpl_rel).read_text(encoding="utf-8")
            for state in ("PASS", "FAIL", "UNVERIFIED"):
                self.assertIn(state, tpl_text, f"{tpl_rel} missing state {state}")
            self.assertIn("PASS WITH UNVERIFIED CHECKS", tpl_text, f"{tpl_rel} missing conditional pass verdict")
            for tag in ("Hard Constraint [Normative]", "Contextual [Recommendation]", "Preference"):
                self.assertIn(tag, tpl_text, f"{tpl_rel} missing canonical finding tag '{tag}'")

    def test_authoritative_requirement_ownership_and_no_duplication(self) -> None:
        for ref_rel, anchors in AUTHORITATIVE_OWNERSHIP_ANCHORS.items():
            text = (ROOT / ref_rel).read_text(encoding="utf-8").lower()
            for anchor in anchors:
                self.assertIn(anchor, text, f"Authoritative owner {ref_rel} missing anchor '{anchor}'")

        # Ensure workflows/templates consume quality-requirements.md without duplicating its full matrix
        for wf_rel in WORKFLOW_FILES:
            lower = (ROOT / wf_rel).read_text(encoding="utf-8").lower()
            self.assertIn("references/quality-requirements.md", lower, f"{wf_rel} must reference quality-requirements.md")
            self.assertNotIn("## 5.5 critical requirements verification matrix", lower)
            self.assertNotIn("## 5.2 distinct, non-interchangeable evidence types", lower)

        if (ROOT / "docs/ARCHITECTURE.md").is_file():
            arch = (ROOT / "docs/ARCHITECTURE.md").read_text(encoding="utf-8")
            self.assertIn("Single Authoritative Requirement Ownership", arch)
            for owner in AUTHORITATIVE_OWNERSHIP_ANCHORS:
                self.assertIn(owner, arch, f"docs/ARCHITECTURE.md missing authoritative owner {owner}")

    def test_optional_addons_and_specialists_handled_safely(self) -> None:
        defaults = yaml.safe_load((ROOT / "config/defaults.yaml").read_text(encoding="utf-8"))
        self.assertFalse(defaults["specialist_discovery"]["fail_on_missing_optional_specialist"])
        self.assertFalse(defaults["knowledge_packs"]["ui_patterns"]["fail_on_missing"])

        pack_paths = defaults["knowledge_packs"]["ui_patterns"]["search_paths"]
        skill_text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        integ_text = (ROOT / "references/integrations/ui-patterns-knowledge-pack.md").read_text(encoding="utf-8")
        for sp in pack_paths:
            self.assertIn(sp, skill_text, f"SKILL.md missing search path {sp}")
            self.assertIn(sp, integ_text, f"ui-patterns-knowledge-pack.md missing search path {sp}")

        self.assertIn("never block or abort", skill_text.lower())
        self.assertIn("never fabricate pattern citations", skill_text.lower())
        spec_contract = (ROOT / "references/integrations/specialist-integration-contract.md").read_text(encoding="utf-8").lower()
        self.assertIn("graceful fallback", spec_contract)
        self.assertIn("never fake runtime verification", spec_contract)


if __name__ == "__main__":
    unittest.main()
