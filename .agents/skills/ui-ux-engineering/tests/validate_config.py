#!/usr/bin/env python3
"""Validate standalone ui-ux-engineering configuration, standards registries, project overrides, and SKILL.md."""

import argparse
from pathlib import Path
import sys
import yaml

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_STANDARD_FIELDS = {
    "id",
    "enabled",
    "activation",
    "source_attribution",
    "applicability",
    "version",
    "last_verified",
    "conflicts",
    "verification_methods",
    "reference_path",
}
VALID_ACTIVATION_MODES = {"core", "conditional", "reference"}
VALID_TIERS = {
    "tier_1_normative_standard",
    "tier_2_functional_safety",
    "tier_3_evidence_based_practice",
    "tier_4_platform_and_specialist",
    "tier_5_project_direction",
}
VALID_BACKEND_SCOPES = {"ui-only", "frontend-api", "full-stack"}
VALID_SPECIALIST_MODES = {"auto", "manual", "disabled"}
VALID_PACK_MODES = {"auto", "disabled"}

REQUIRED_DEFAULTS_FIELDS = {
    "schema_version",
    "default_conformance_floor",
    "default_viewports_px",
    "min_touch_target_dip",
    "default_backend_scope",
    "standards_registry",
    "extensions_registry",
    "specialist_discovery",
    "knowledge_packs",
    "verification",
}
ALLOWED_PROJECT_CONFIG_KEYS = REQUIRED_DEFAULTS_FIELDS | {
    "conformance_floor",
    "viewports_px",
    "backend_scope",
}


def is_positive_int(value: object) -> bool:
    return isinstance(value, int) and not isinstance(value, bool) and value > 0


def load_yaml(path: Path) -> dict:
    if not path.exists():
        raise FileNotFoundError(f"Missing required YAML file: {path}")
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError as exc:
        raise ValueError(f"{path}: invalid YAML syntax ({exc})") from exc
    if not isinstance(data, dict):
        raise ValueError(f"{path}: expected YAML mapping at document root")
    return data


def validate_shared_config_fields(data: dict, source_label: str, require_all: bool) -> list[str]:
    errors: list[str] = []

    if require_all:
        missing = sorted(REQUIRED_DEFAULTS_FIELDS - set(data.keys()))
        if missing:
            errors.append(f"{source_label}: missing required fields {missing}")
    else:
        unknown = sorted(set(data.keys()) - ALLOWED_PROJECT_CONFIG_KEYS)
        if unknown:
            errors.append(f"{source_label}: unknown config field(s) {unknown}")

    if "schema_version" in data:
        if not isinstance(data["schema_version"], str) or not data["schema_version"].strip():
            errors.append(f"{source_label}: invalid field 'schema_version' (must be non-empty string)")

    for floor_key in ("default_conformance_floor", "conformance_floor"):
        if floor_key in data:
            val = data[floor_key]
            if not isinstance(val, str) or not val.strip():
                errors.append(f"{source_label}: invalid field '{floor_key}' (must be non-empty string)")

    for vp_key in ("default_viewports_px", "viewports_px"):
        if vp_key in data:
            vps = data[vp_key]
            if not isinstance(vps, list) or not vps or not all(is_positive_int(v) for v in vps):
                errors.append(f"{source_label}: invalid field '{vp_key}' (must be non-empty list of positive integers)")

    if "min_touch_target_dip" in data:
        if not is_positive_int(data["min_touch_target_dip"]):
            errors.append(f"{source_label}: invalid field 'min_touch_target_dip' (must be positive integer)")

    for scope_key in ("default_backend_scope", "backend_scope"):
        if scope_key in data:
            if data[scope_key] not in VALID_BACKEND_SCOPES:
                errors.append(
                    f"{source_label}: invalid field '{scope_key}' "
                    f"(must be one of {sorted(VALID_BACKEND_SCOPES)})"
                )

    for reg_key in ("standards_registry", "extensions_registry"):
        if reg_key in data:
            rel = data[reg_key]
            if not isinstance(rel, str) or not rel.strip() or not (ROOT / rel).is_file():
                errors.append(f"{source_label}: invalid field '{reg_key}' (file not found: {rel})")

    if "specialist_discovery" in data:
        sd = data["specialist_discovery"]
        if not isinstance(sd, dict):
            errors.append(f"{source_label}: invalid field 'specialist_discovery' (must be mapping)")
        else:
            if "mode" in sd and sd["mode"] not in VALID_SPECIALIST_MODES:
                errors.append(
                    f"{source_label}: invalid field 'specialist_discovery.mode' "
                    f"(must be one of {sorted(VALID_SPECIALIST_MODES)})"
                )
            for bkey in ("antislop_enforce_dials", "fail_on_missing_optional_specialist"):
                if bkey in sd and not isinstance(sd[bkey], bool):
                    errors.append(f"{source_label}: invalid field 'specialist_discovery.{bkey}' (must be boolean)")
                elif require_all and bkey not in sd:
                    errors.append(f"{source_label}: missing field 'specialist_discovery.{bkey}'")
            if require_all and "mode" not in sd:
                errors.append(f"{source_label}: missing field 'specialist_discovery.mode'")

    if "knowledge_packs" in data:
        kp = data["knowledge_packs"]
        if not isinstance(kp, dict):
            errors.append(f"{source_label}: invalid field 'knowledge_packs' (must be mapping)")
        elif "ui_patterns" in kp:
            up = kp["ui_patterns"]
            if not isinstance(up, dict):
                errors.append(f"{source_label}: invalid field 'knowledge_packs.ui_patterns' (must be mapping)")
            else:
                for bkey in ("enabled", "fail_on_missing"):
                    if bkey in up and not isinstance(up[bkey], bool):
                        errors.append(
                            f"{source_label}: invalid field 'knowledge_packs.ui_patterns.{bkey}' (must be boolean)"
                        )
                    elif require_all and bkey not in up:
                        errors.append(f"{source_label}: missing field 'knowledge_packs.ui_patterns.{bkey}'")
                if "mode" in up and up["mode"] not in VALID_PACK_MODES:
                    errors.append(
                        f"{source_label}: invalid field 'knowledge_packs.ui_patterns.mode' "
                        f"(must be one of {sorted(VALID_PACK_MODES)})"
                    )
                elif require_all and "mode" not in up:
                    errors.append(f"{source_label}: missing field 'knowledge_packs.ui_patterns.mode'")
                if "path" in up and (not isinstance(up["path"], str) or not up["path"].strip()):
                    errors.append(
                        f"{source_label}: invalid field 'knowledge_packs.ui_patterns.path' (must be non-empty string)"
                    )
                if "search_paths" in up:
                    sp = up["search_paths"]
                    if not isinstance(sp, list) or not sp or not all(isinstance(p, str) and p.strip() for p in sp):
                        errors.append(
                            f"{source_label}: invalid field 'knowledge_packs.ui_patterns.search_paths' "
                            "(must be non-empty list of strings)"
                        )
                elif require_all:
                    errors.append(f"{source_label}: missing field 'knowledge_packs.ui_patterns.search_paths'")
        elif require_all:
            errors.append(f"{source_label}: missing field 'knowledge_packs.ui_patterns'")

    if "verification" in data:
        ver = data["verification"]
        if not isinstance(ver, dict):
            errors.append(f"{source_label}: invalid field 'verification' (must be mapping)")
        else:
            for bkey in ("require_runtime_for_pass", "allow_static_only_with_unverified_tag"):
                if bkey in ver and not isinstance(ver[bkey], bool):
                    errors.append(f"{source_label}: invalid field 'verification.{bkey}' (must be boolean)")
                elif require_all and bkey not in ver:
                    errors.append(f"{source_label}: missing field 'verification.{bkey}'")

    return errors


def validate_project_config(path: Path) -> list[str]:
    try:
        data = load_yaml(path)
    except (FileNotFoundError, ValueError) as exc:
        return [str(exc)]
    return validate_shared_config_fields(data, str(path), require_all=False)


def validate_standard_entry(entry: dict, source_name: str, seen_ids: set[str]) -> list[str]:
    errors: list[str] = []
    missing = REQUIRED_STANDARD_FIELDS - set(entry.keys())
    entry_id = entry.get("id", "<missing-id>")
    if missing:
        errors.append(f"{source_name}[{entry_id}]: missing fields {sorted(missing)}")
        return errors

    if entry_id in seen_ids:
        errors.append(f"{source_name}[{entry_id}]: duplicate standard id")
    seen_ids.add(entry_id)

    if not isinstance(entry["enabled"], bool):
        errors.append(f"{source_name}[{entry_id}]: 'enabled' must be boolean")

    act = entry["activation"]
    if not isinstance(act, dict) or act.get("mode") not in VALID_ACTIVATION_MODES:
        errors.append(f"{source_name}[{entry_id}]: activation.mode must be one of {sorted(VALID_ACTIVATION_MODES)}")

    attr = entry["source_attribution"]
    for key in ("title", "author_publisher", "canonical_url", "license"):
        if not isinstance(attr, dict) or not attr.get(key):
            errors.append(f"{source_name}[{entry_id}]: source_attribution.{key} is required")

    app = entry["applicability"]
    for key in ("platforms", "ui_types", "backend_scope"):
        if not isinstance(app, dict) or not isinstance(app.get(key), list):
            errors.append(f"{source_name}[{entry_id}]: applicability.{key} must be a list")

    conflicts = entry["conflicts"]
    if not isinstance(conflicts, dict) or conflicts.get("authority_tier") not in VALID_TIERS:
        errors.append(f"{source_name}[{entry_id}]: conflicts.authority_tier invalid")

    if not isinstance(entry["verification_methods"], list) or not entry["verification_methods"]:
        errors.append(f"{source_name}[{entry_id}]: verification_methods must be a non-empty list")

    ref_path = ROOT / entry["reference_path"]
    if not ref_path.is_file():
        errors.append(f"{source_name}[{entry_id}]: reference_path not found: {entry['reference_path']}")

    return errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate ui-ux-engineering configuration and registries.")
    parser.add_argument(
        "--project-config",
        type=Path,
        default=None,
        help="Optional project override YAML file (.ui-ux-engineering.yaml or config/project.yaml) to validate loudly.",
    )
    args = parser.parse_args(argv)

    errors: list[str] = []

    defaults = load_yaml(ROOT / "config/defaults.yaml")
    errors.extend(validate_shared_config_fields(defaults, "config/defaults.yaml", require_all=True))

    project_candidates: list[Path] = []
    if args.project_config is not None:
        if not args.project_config.exists():
            errors.append(f"{args.project_config}: project config file not found")
        else:
            project_candidates.append(args.project_config)
    else:
        for rel_candidate in (".ui-ux-engineering.yaml", "config/project.yaml"):
            cand = ROOT / rel_candidate
            if cand.exists():
                project_candidates.append(cand)

    for proj_path in project_candidates:
        errors.extend(validate_project_config(proj_path))

    seen_ids: set[str] = set()
    standards_doc = load_yaml(ROOT / "config/standards.yaml")
    standards = standards_doc.get("standards", [])
    if not isinstance(standards, list) or not standards:
        errors.append("config/standards.yaml: 'standards' must be a non-empty list")
    else:
        for entry in standards:
            errors.extend(validate_standard_entry(entry, "config/standards.yaml", seen_ids))

    extensions_doc = load_yaml(ROOT / "config/extensions.yaml")
    extensions = extensions_doc.get("extensions", [])
    if not isinstance(extensions, list):
        errors.append("config/extensions.yaml: 'extensions' must be a list")
    else:
        for entry in extensions:
            errors.extend(validate_standard_entry(entry, "config/extensions.yaml", seen_ids))

    registry = load_yaml(ROOT / "references/source-registry.yaml")
    for src in registry.get("sources", []):
        local_files = src.get("local_files", [])
        if not local_files:
            errors.append(f"references/source-registry.yaml[{src.get('id')}]: local_files missing")
        for local_file in local_files:
            if not (ROOT / local_file).is_file():
                errors.append(f"references/source-registry.yaml[{src.get('id')}]: missing local file {local_file}")

    skill_text = (ROOT / "SKILL.md").read_text(encoding="utf-8")
    lines = skill_text.splitlines()
    if len(lines) >= 500:
        errors.append(f"SKILL.md exceeds 500-line budget ({len(lines)} lines)")
    if not skill_text.startswith("---\n"):
        errors.append("SKILL.md missing YAML frontmatter")
    else:
        fm_end = skill_text.find("\n---\n", 4)
        if fm_end == -1:
            errors.append("SKILL.md unterminated YAML frontmatter")
        else:
            fm = yaml.safe_load(skill_text[4:fm_end])
            if not isinstance(fm, dict) or fm.get("name") != "ui-ux-engineering" or not fm.get("description"):
                errors.append("SKILL.md frontmatter invalid: expected name='ui-ux-engineering' and non-empty description")

    if errors:
        print("VALIDATION FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(
        f"VALIDATION PASSED: {len(standards)} standards, {len(extensions)} extensions, "
        f"{len(registry.get('sources', []))} registry sources, "
        f"SKILL.md ({len(lines)} lines)."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
