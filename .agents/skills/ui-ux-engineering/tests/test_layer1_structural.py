#!/usr/bin/env python3
"""Layer 1 — Structural Validation for ui-ux-engineering.

Validates required files, skill metadata, YAML configuration parsing, relative
markdown links, expected reference inclusion, absence of broken paths or
internal research leaks, UI Patterns preservation, and release exclusion rules.
"""

import importlib.util
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
import zipfile
import yaml

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_CORE_FILES = (
    "SKILL.md",
    "README.md",
    "CHANGELOG.md",
    "config/defaults.yaml",
    "config/standards.yaml",
    "config/extensions.yaml",
    "references/source-registry.yaml",
    "references/authority-and-precedence.md",
    "references/quality-requirements.md",
    "references/accessibility/wcag-22-requirements.md",
    "references/accessibility/wai-aria-apg-patterns.md",
    "references/usability/nng-heuristics-and-workflows.md",
    "references/usability/nng-ia-navigation-and-data-heavy-uis.md",
    "references/usability/hci-cognition-memory-and-decision-making.md",
    "references/visual-design/perception-and-visual-hierarchy.md",
    "references/responsive/responsive-ergonomics-and-reflow.md",
    "references/performance/interaction-latency-and-perceived-performance.md",
    "references/performance/modern-web-guidance-integration.md",
    "references/platforms/apple-hig.md",
    "references/integrations/anti-slop.md",
    "references/integrations/specialist-integration-contract.md",
    "references/integrations/ui-patterns-knowledge-pack.md",
    "workflows/audit.md",
    "workflows/component-review.md",
    "workflows/design.md",
    "workflows/discovery.md",
    "workflows/implementation.md",
    "workflows/pre-merge-review.md",
    "workflows/refactor.md",
    "workflows/restyle.md",
    "workflows/verify-runtime.md",
    "workflows/visual-review.md",
    "templates/DESIGN.md",
    "templates/ui-specification.md",
    "templates/audit-report.md",
    "templates/component-review-report.md",
    "templates/visual-review-report.md",
    "templates/verification-report.md",
)

LEAK_PATTERNS = (
    (re.compile(r"\bU[1-6]\b"), "internal decision ID (U1-U6)"),
    (re.compile(r"\bR-\d+\b"), "internal rule/research ID (R-XX)"),
    (re.compile(r"\bREQ-\d+"), "internal requirement ID (REQ-XX)"),
    (re.compile(r"\bDEF-\d+"), "internal defect ID (DEF-XX)"),
    (re.compile(r"\bUNV-\d+"), "internal unverified ID (UNV-XX)"),
    (re.compile(r"\bISS-\d+"), "internal issue ID (ISS-XX)"),
    (re.compile(r"Decision U\d"), "internal decision label"),
    (re.compile(r"\bPhase [0-9]+\b"), "internal phase label"),
)


class Layer1StructuralTests(unittest.TestCase):
    def test_required_core_files_exist(self) -> None:
        missing = [rel for rel in REQUIRED_CORE_FILES if not (ROOT / rel).is_file()]
        self.assertEqual(missing, [], f"Missing required core files: {missing}")

    def test_skill_metadata_and_configs_parse(self) -> None:
        skill_text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
        lines = skill_text.splitlines()
        self.assertLess(len(lines), 500, f"SKILL.md has {len(lines)} lines (>= 500)")
        self.assertTrue(skill_text.startswith("---\n"), "SKILL.md missing frontmatter start")
        end = skill_text.find("\n---\n", 4)
        self.assertNotEqual(end, -1, "SKILL.md missing frontmatter end")
        fm = yaml.safe_load(skill_text[4:end])
        self.assertEqual(fm.get("name"), "ui-ux-engineering")
        desc = fm.get("description", "")
        self.assertIsInstance(desc, str)
        self.assertGreater(len(desc), 20)
        self.assertLessEqual(len(desc), 1024)

        for cfg_rel in (
            "config/defaults.yaml",
            "config/standards.yaml",
            "config/extensions.yaml",
            "references/source-registry.yaml",
        ):
            parsed = yaml.safe_load((ROOT / cfg_rel).read_text(encoding="utf-8"))
            self.assertIsInstance(parsed, dict, f"{cfg_rel} must parse to a YAML mapping")

        proc = subprocess.run(
            [sys.executable, str(ROOT / "tests/validate_config.py")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0, f"validate_config.py failed:\n{proc.stdout}\n{proc.stderr}")

    def test_all_relative_markdown_links_resolve(self) -> None:
        md_files = [
            ROOT / "SKILL.md",
            ROOT / "README.md",
            ROOT / "CHANGELOG.md",
            *sorted((ROOT / "workflows").glob("*.md")),
            *sorted((ROOT / "templates").glob("*.md")),
            *sorted((ROOT / "references").rglob("*.md")),
        ]
        if (ROOT / "docs").is_dir():
            md_files.extend(sorted((ROOT / "docs").rglob("*.md")))

        broken: list[str] = []
        link_re = re.compile(r"\[[^\]]+\]\(([^)#\s]+)(?:#[^)]+)?\)")
        for md_path in md_files:
            text = md_path.read_text(encoding="utf-8")
            for m in link_re.finditer(text):
                href = m.group(1).strip()
                if href.startswith(("http://", "https://", "mailto:")):
                    continue
                resolved = (md_path.parent / href).resolve()
                if not resolved.exists():
                    broken.append(f"{md_path.relative_to(ROOT)} -> {href}")
        self.assertEqual(broken, [], f"Broken relative markdown links: {broken}")

    def test_all_reference_modules_are_registered_and_nonempty(self) -> None:
        registry = yaml.safe_load((ROOT / "references/source-registry.yaml").read_text(encoding="utf-8"))
        indexed_files: set[str] = set()
        for src in registry.get("sources", []):
            for rel in src.get("local_files", []):
                indexed_files.add(rel)
                target = ROOT / rel
                self.assertTrue(target.is_file(), f"Missing registered source file: {rel}")
                self.assertGreater(target.stat().st_size, 100, f"Reference file unexpectedly tiny: {rel}")

        internal_origin_refs = {
            "references/authority-and-precedence.md",
            "references/quality-requirements.md",
        }
        actual_refs = {
            p.relative_to(ROOT).as_posix()
            for p in (ROOT / "references").rglob("*.md")
        }
        unindexed = sorted(actual_refs - indexed_files - internal_origin_refs)
        self.assertEqual(unindexed, [], f"External-source reference files missing from source-registry.yaml: {unindexed}")
        for iref in sorted(internal_origin_refs):
            self.assertTrue((ROOT / iref).is_file(), f"Missing internal-origin reference: {iref}")

        standards = yaml.safe_load((ROOT / "config/standards.yaml").read_text(encoding="utf-8"))
        for entry in standards.get("standards", []):
            ref_path = entry.get("reference_path", "")
            self.assertTrue((ROOT / ref_path).is_file(), f"Standard {entry.get('id')} missing reference_path: {ref_path}")

    def test_ui_patterns_pack_preserved_when_present(self) -> None:
        pack = ROOT / "addons" / "ui-patterns-knowledge-pack"
        if not pack.is_dir():
            self.skipTest("Standalone core copy without addons/ui-patterns-knowledge-pack")

        self.assertEqual(len(list((pack / "patterns").glob("*.md"))), 203)
        self.assertEqual(len(list((pack / "categories").glob("*.md"))), 11)
        for req in ("README.md", "LICENSE.md", "ATTRIBUTION.md", "manifest.yaml", "index.md", "catalogue.yaml"):
            self.assertTrue((pack / req).is_file(), f"Missing companion pack file: {req}")

    def test_release_exclusions_and_clean_core_packaging(self) -> None:
        pkg_script = ROOT / "scripts" / "package_release.py"
        if not pkg_script.is_file():
            self.skipTest("Standalone core copy without scripts/package_release.py")

        spec = importlib.util.spec_from_file_location("package_release", pkg_script)
        mod = importlib.util.module_from_spec(spec)
        assert spec.loader is not None
        spec.loader.exec_module(mod)

        skillignore_text = (ROOT / ".skillignore").read_text(encoding="utf-8")
        for expected_ignore in (
            "addons/",
            "research/",
            "planning/",
            "scripts/",
            "docs/",
            "AGENTS.md",
            "tests/scenarios/",
            "tests/eval_results/",
            "tests/TEST-PLAN.md",
            "tests/TEST-RESULTS.md",
            "tests/COVERAGE.md",
            "tests/FAILURES.md",
        ):
            self.assertIn(expected_ignore, skillignore_text, f".skillignore missing exclusion '{expected_ignore}'")

        with tempfile.TemporaryDirectory() as tmpdir:
            core_zip = Path(tmpdir) / "ui-ux-engineering.zip"
            mod.build_core_archive(core_zip)
            self.assertEqual(mod.verify_core_archive(core_zip), [])

            with zipfile.ZipFile(core_zip, "r") as zf:
                names = set(zf.namelist())
                for req in REQUIRED_CORE_FILES:
                    self.assertIn(
                        f"ui-ux-engineering/{req}",
                        names,
                        f"Required core file excluded from archive: {req}",
                    )
                for forbidden_prefix in mod.FORBIDDEN_CORE_PREFIXES:
                    leaked = [n for n in names if n.startswith(forbidden_prefix)]
                    self.assertEqual(leaked, [], f"Excluded prefix {forbidden_prefix} leaked into core zip: {leaked}")

                leaks: list[str] = []
                for name in sorted(names):
                    if not name.endswith((".md", ".yaml")):
                        continue
                    content = zf.read(name).decode("utf-8", errors="replace")
                    for idx, line in enumerate(content.splitlines(), start=1):
                        for rx, label in LEAK_PATTERNS:
                            if rx.search(line):
                                leaks.append(f"{name}:{idx} [{label}]: {line.strip()}")
                self.assertEqual(leaks, [], f"Internal research/planning IDs leaked in core zip:\n" + "\n".join(leaks))


if __name__ == "__main__":
    unittest.main()
