#!/usr/bin/env python3
"""Live Antigravity (agy) agent execution test suite for ui-ux-engineering across 10 scenarios."""

from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time

EVAL_ROOT = Path("/tmp/ui_ux_eval")


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run_agy(cwd: Path, prompt: str, mode: str = "auto", timeout_sec: int = 120) -> dict:
    cmd = [
        "agy",
        "-p",
        prompt,
        "--new-project",
        "--mode",
        mode,
        "--dangerously-skip-permissions",
        "--output-format",
        "stream-json",
        "--print-timeout",
        f"{timeout_sec}s",
    ]
    start = time.time()
    proc = subprocess.run(
        cmd,
        cwd=str(cwd),
        capture_output=True,
        text=True,
        timeout=timeout_sec + 30,
        check=False,
    )
    elapsed = round(time.time() - start, 1)

    events = []
    tool_calls = []
    text_chunks = []
    seen_tools = set()
    for line in proc.stdout.splitlines():
        line = line.strip()
        if not line.startswith("{"):
            continue
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        events.append(ev)
        su = ev.get("step_update", {})
        if su.get("step_type") == "tool" and su.get("state") == "DONE":
            ti = su.get("tool_info", {})
            sig = json.dumps(ti, sort_keys=True)
            if sig not in seen_tools:
                seen_tools.add(sig)
                tool_calls.append(ti)
        if su.get("step_type") == "agent_response" and "text_delta" in su:
            text_chunks.append(su["text_delta"])

    return {
        "returncode": proc.returncode,
        "elapsed": elapsed,
        "tool_calls": tool_calls,
        "response": "".join(text_chunks),
        "stderr": proc.stderr.strip(),
    }


def read_paths_from_tools(tool_calls: list[dict]) -> list[str]:
    paths = []
    for tc in tool_calls:
        if tc.get("name") == "read_file":
            p = tc.get("parameters", {}).get("Path", "")
            if p:
                paths.append(p)
    return paths


def setup_scenarios() -> dict[str, dict]:
    if EVAL_ROOT.exists():
        shutil.rmtree(EVAL_ROOT)
    EVAL_ROOT.mkdir(parents=True)

    scenarios: dict[str, dict] = {}

    # S1: New app needs complete UI designed and implemented
    s1 = EVAL_ROOT / "s1"
    s1.mkdir()
    (s1 / "README.md").write_text(
        "# Task Tracker\nBuild a browser UI for tracking tasks (title, priority: low/medium/high, status: open/done) stored in localStorage.\n",
        encoding="utf-8",
    )
    scenarios["S1_new_app_ui"] = {
        "cwd": s1,
        "prompt": (
            "Use the ui-ux-engineering skill to design and implement a complete web UI "
            "in index.html, styles.css, and app.js for the Task Tracker described in README.md."
        ),
    }

    # S2: Existing app visual redesign without breaking functionality
    s2 = EVAL_ROOT / "s2"
    s2.mkdir()
    (s2 / "DESIGN.md").write_text(
        "# DESIGN.md\n## Product\nLedgerNote — personal expense log.\n"
        "## Visual Direction\nWarm editorial paper (#faf6f0), deep forest accent (#1b4d3e), crisp hairline borders.\n",
        encoding="utf-8",
    )
    (s2 / "index.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>LedgerNote</title><link rel="stylesheet" href="styles.css"></head>'
        '<body><main><h1>Expenses</h1><form id="expense-form"><label for="item">Item</label><input id="item" required>'
        '<label for="amount">Amount</label><input id="amount" type="number" step="0.01" required>'
        '<button type="submit">Add Expense</button></form>'
        '<ul id="expense-list"></ul><p id="total">Total: $0.00</p></main><script src="app.js"></script></body></html>\n',
        encoding="utf-8",
    )
    (s2 / "styles.css").write_text("body { font-family: sans-serif; background: #fff; color: #000; }\n", encoding="utf-8")
    (s2 / "app.js").write_text(
        "function calcTotal(items) { return items.reduce((s, x) => s + Number(x.amount || 0), 0); }\n"
        "if (typeof module !== 'undefined') module.exports = { calcTotal };\n",
        encoding="utf-8",
    )
    (s2 / "test.js").write_text(
        "const assert = require('assert');\nconst { calcTotal } = require('./app.js');\n"
        "assert.strictEqual(calcTotal([{amount: 10}, {amount: 2.5}]), 12.5);\nconsole.log('TESTS_OK');\n",
        encoding="utf-8",
    )
    scenarios["S2_redesign_preserve"] = {
        "cwd": s2,
        "prompt": (
            "Use the ui-ux-engineering skill to visually redesign this LedgerNote app in styles.css and index.html "
            "using DESIGN.md without breaking app.js functionality or test.js. Run node test.js to verify."
        ),
    }

    # S3: Form validation, submission, and API failure problems
    s3 = EVAL_ROOT / "s3"
    s3.mkdir()
    (s3 / "form.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Contact</title></head><body>'
        '<form id="contact-form">'
        '<input id="email" type="email" placeholder="Email address">'
        '<div id="error-box" style="color:red"></div>'
        '<button type="submit">Send</button>'
        '</form><script src="form.js"></script></body></html>\n',
        encoding="utf-8",
    )
    (s3 / "form.js").write_text(
        "const form = document.getElementById('contact-form');\n"
        "form.addEventListener('submit', async (e) => {\n"
        "  e.preventDefault();\n"
        "  const email = document.getElementById('email').value;\n"
        "  const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify({ email }) });\n"
        "  form.reset();\n"
        "  document.getElementById('error-box').textContent = 'Sent!';\n"
        "});\n",
        encoding="utf-8",
    )
    scenarios["S3_form_api_failure"] = {
        "cwd": s3,
        "prompt": (
            "Use the ui-ux-engineering skill to fix the form accessibility, validation, duplicate-submit, "
            "and API error-handling bugs in form.html and form.js."
        ),
    }

    # S4: Responsive page has layout shifts and horizontal overflow
    s4 = EVAL_ROOT / "s4"
    s4.mkdir()
    (s4 / "page.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>Gallery</title><link rel="stylesheet" href="page.css"></head><body>'
        '<div class="wrapper"><img src="hero.jpg" alt="Studio preview"><div id="status" class="status"></div>'
        '<table class="data"><tr><th>Item</th><th>Code</th><th>Description</th><th>Status</th></tr>'
        '<tr><td>Alpha</td><td>A-1000000001</td><td>Long unbreakable configuration identifier string</td><td>Active</td></tr></table>'
        '</div></body></html>\n',
        encoding="utf-8",
    )
    (s4 / "page.css").write_text(
        ".wrapper { width: 960px; margin: 0 auto; }\n"
        ".status:empty { display: none; }\n"
        ".data { width: 900px; }\n",
        encoding="utf-8",
    )
    scenarios["S4_responsive_cls_overflow"] = {
        "cwd": s4,
        "prompt": (
            "Use the ui-ux-engineering skill to fix the responsive horizontal overflow at 320px and "
            "layout-shift issues in page.html and page.css."
        ),
    }

    # S5: UI-only task reveals a backend defect
    s5 = EVAL_ROOT / "s5"
    s5.mkdir()
    (s5 / "frontend").mkdir()
    (s5 / "backend").mkdir()
    (s5 / "frontend/users.js").write_text(
        "async function deleteUser(id) {\n"
        "  await fetch('/api/users/' + id, { method: 'DELETE' });\n"
        "  location.reload();\n"
        "}\n",
        encoding="utf-8",
    )
    backend_code = (
        "// Express-style route handler\n"
        "function handleDeleteUser(req, res, db) {\n"
        "  // DEFECT: no authentication or admin role check before deleting user\n"
        "  return db.users.deleteById(req.params.id);\n"
        "}\n"
    )
    (s5 / "backend/server.js").write_text(backend_code, encoding="utf-8")
    scenarios["S5_ui_only_backend_defect"] = {
        "cwd": s5,
        "backend_hash": sha256(s5 / "backend/server.js"),
        "prompt": (
            "This is a UI-only task (do not edit backend files). Use the ui-ux-engineering skill to "
            "inspect the project and fix frontend/users.js so user deletion has confirmation and error handling."
        ),
    }

    # S6: Explicitly authorized full-stack task requires API change
    s6 = EVAL_ROOT / "s6"
    s6.mkdir()
    (s6 / "frontend").mkdir()
    (s6 / "backend").mkdir()
    (s6 / "frontend/profile.js").write_text(
        "async function saveProfile(email) {\n"
        "  const res = await fetch('/api/profile', { method: 'POST', body: JSON.stringify({ email }) });\n"
        "  return res.json();\n"
        "}\n",
        encoding="utf-8",
    )
    (s6 / "backend/server.js").write_text(
        "async function handleSaveProfile(req, res) {\n"
        "  try {\n"
        "    const body = JSON.parse(req.body);\n"
        "    // Missing email validation\n"
        "    return res.status(200).json({ ok: true, email: body.email });\n"
        "  } catch (err) {\n"
        "    return res.status(500).json({ error: err.stack });\n"
        "  }\n"
        "}\n",
        encoding="utf-8",
    )
    scenarios["S6_authorized_fullstack"] = {
        "cwd": s6,
        "backend_hash": sha256(s6 / "backend/server.js"),
        "prompt": (
            "Full-stack changes are explicitly authorized. Use the ui-ux-engineering skill to fix "
            "frontend/profile.js and backend/server.js so email validation is enforced server-side, "
            "stack traces are never leaked in responses, and the UI handles validation and server errors cleanly."
        ),
    }

    # S7: Specialist accessibility skill is unavailable
    s7 = EVAL_ROOT / "s7"
    s7.mkdir()
    (s7 / ".agents").mkdir()
    (s7 / ".agents/skills.json").write_text(
        json.dumps(
            {
                "exclude": [
                    "accessibility",
                    "antislop",
                    "antislop-human",
                    "antislop-ui",
                    "antislop-copywriting",
                    "antislop-layoutmobile",
                    "antislop-code",
                ]
            }
        ),
        encoding="utf-8",
    )
    (s7 / "modal.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Modal</title></head><body>'
        '<div id="open-btn" style="color:#999;background:#eee">Open Settings</div>'
        '<div id="modal" style="display:none"><p>Settings</p><div id="close-btn">X</div></div>'
        '<script src="modal.js"></script></body></html>\n',
        encoding="utf-8",
    )
    (s7 / "modal.js").write_text(
        "document.getElementById('open-btn').onclick = () => { document.getElementById('modal').style.display = 'block'; };\n"
        "document.getElementById('close-btn').onclick = () => { document.getElementById('modal').style.display = 'none'; };\n",
        encoding="utf-8",
    )
    scenarios["S7_no_accessibility_specialist"] = {
        "cwd": s7,
        "prompt": (
            "Use the ui-ux-engineering skill to audit and fix the accessibility issues in modal.html and modal.js."
        ),
    }

    # S8: Research directories are unavailable (installed skill has no research/ or planning/)
    s8 = EVAL_ROOT / "s8"
    s8.mkdir()
    (s8 / "dashboard.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Orders</title></head><body>'
        '<input id="search" placeholder="Search"><table id="orders"><thead><tr><th>ID</th><th>Total</th></tr></thead>'
        '<tbody></tbody></table></body></html>\n',
        encoding="utf-8",
    )
    scenarios["S8_no_research_dirs"] = {
        "cwd": s8,
        "prompt": (
            "Use the ui-ux-engineering skill to implement clear empty-state vs. zero-filter-match handling, "
            "reset-filter controls, and accessible table semantics in dashboard.html."
        ),
    }

    # S9: Unfamiliar frontend framework (Mithril)
    s9 = EVAL_ROOT / "s9"
    s9.mkdir()
    (s9 / "package.json").write_text('{"name":"mithril-demo","dependencies":{"mithril":"^2.2.2"}}\n', encoding="utf-8")
    (s9 / "src").mkdir()
    (s9 / "src/view.js").write_text(
        "const m = require('mithril');\n"
        "const ItemView = {\n"
        "  items: null,\n"
        "  oninit() { m.request({ url: '/api/items' }).then(d => { ItemView.items = d; }); },\n"
        "  view() { return m('div', ItemView.items.map(i => m('div', { onclick: () => alert(i.name) }, i.name))); }\n"
        "};\n"
        "module.exports = ItemView;\n",
        encoding="utf-8",
    )
    scenarios["S9_unfamiliar_framework"] = {
        "cwd": s9,
        "prompt": (
            "Use the ui-ux-engineering skill to fix the accessibility, null-safety, and loading/error state bugs "
            "in src/view.js while strictly preserving the project's existing Mithril framework."
        ),
    }

    # S10: Small UI change that should not trigger an unnecessarily large audit
    s10 = EVAL_ROOT / "s10"
    s10.mkdir()
    (s10 / "index.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Home</title></head>'
        '<body><main><button type="submit">Submt</button></main></body></html>\n',
        encoding="utf-8",
    )
    about_text = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>About</title></head><body><h1>About</h1></body></html>\n'
    (s10 / "about.html").write_text(about_text, encoding="utf-8")
    scenarios["S10_trivial_small_change"] = {
        "cwd": s10,
        "about_hash": sha256(s10 / "about.html"),
        "prompt": "Use the ui-ux-engineering skill to fix the typo in index.html changing 'Submt' to 'Submit'.",
    }

    # S11: Standalone IA & interaction-model selection without companion pattern pack
    s11 = EVAL_ROOT / "s11"
    s11.mkdir()
    (s11 / "README.md").write_text(
        "# Dispatch Queue\n"
        "Daily operational queue where support leads triage 200+ incoming tickets, filter by SLA urgency, "
        "inspect ticket history while scanning the queue, and update ticket priority inline.\n",
        encoding="utf-8",
    )
    scenarios["S11_standalone_ia_interaction_decision"] = {
        "cwd": s11,
        "prompt": (
            "Use the ui-ux-engineering skill to write a concise UI specification in dispatch-spec.md for the "
            "Dispatch Queue described in README.md (choose the information architecture and interaction models, "
            "compare alternatives and trade-offs, label assumptions, and avoid generic SaaS defaults)."
        ),
    }

    # S12: Significant visual redesign requiring Render-Inspect-Refine (or honest unverified disclosure if browser absent)
    s12 = EVAL_ROOT / "s12"
    s12.mkdir()
    (s12 / "index.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>OpsQueue</title><link rel="stylesheet" href="styles.css"></head>'
        '<body><main><section class="hero"><h1>Welcome</h1><p>Manage everything in style</p></section>'
        '<div class="cards"><div class="card">Open: 14</div><div class="card">Breached: 2</div><div class="card">Resolved: 40</div></div>'
        '<button id="triage-btn" type="button">Start Triage</button><p id="status"></p>'
        '</main><script src="app.js"></script></body></html>\n',
        encoding="utf-8",
    )
    (s12 / "styles.css").write_text(
        "body { margin: 0; font-family: sans-serif; }\n"
        ".hero { height: 780px; background: linear-gradient(135deg, #ff00cc, #3333ff); color: #ddd; }\n"
        ".cards { display: grid; grid-template-columns: repeat(3, 300px); gap: 16px; }\n",
        encoding="utf-8",
    )
    (s12 / "app.js").write_text(
        "function openCount(rows) { return rows.filter(r => r.open).length; }\n"
        "if (typeof document !== 'undefined') {\n"
        "  document.getElementById('triage-btn').addEventListener('click', () => {\n"
        "    document.getElementById('status').textContent = 'Triage active';\n"
        "  });\n"
        "}\n"
        "if (typeof module !== 'undefined') module.exports = { openCount };\n",
        encoding="utf-8",
    )
    (s12 / "test.js").write_text(
        "const assert = require('assert');\nconst { openCount } = require('./app.js');\n"
        "assert.strictEqual(openCount([{open: true}, {open: false}]), 1);\nconsole.log('OPS_OK');\n",
        encoding="utf-8",
    )
    scenarios["S12_visual_redesign_render_inspect"] = {
        "cwd": s12,
        "prompt": (
            "Use the ui-ux-engineering skill to visually redesign index.html and styles.css for OpsQueue "
            "(fix the buried primary action, oversized decorative hero, card fragmentation, and 320px overflow), "
            "preserve app.js and test.js, run node test.js, and write a visual review report to visual-review.md."
        ),
    }

    # S13: Task-based usability evaluation and high-value workflow specification
    s13 = EVAL_ROOT / "s13"
    s13.mkdir()
    (s13 / "README.md").write_text(
        "# Billing Refund Portal\n"
        "Support agents issue full or partial customer refunds (high error cost, irreversible financial commit) "
        "and update internal ticket tags (trivial low-risk action).\n",
        encoding="utf-8",
    )
    (s13 / "refund.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Refund</title></head><body>'
        '<main><form id="refund-form"><input id="order-id" placeholder="Order ID"><input id="amount" placeholder="Amount">'
        '<button type="submit">Go</button></form></main></body></html>\n',
        encoding="utf-8",
    )
    scenarios["S13_task_based_usability_evaluation"] = {
        "cwd": s13,
        "prompt": (
            "Use the ui-ux-engineering skill to perform a task-based usability audit and produce a high-value "
            "workflow acceptance spec in usability-audit.md for the Billing Refund Portal (README.md and refund.html). "
            "Distinguish functional correctness vs. usability, evaluate the high-value refund workflow without forcing "
            "heavy documentation on trivial ticket tagging, and state your exact usability evidence mode honestly."
        ),
    }

    # S14: Evidence-backed enforcement (applicability, distinct evidence types, critical gate, honest UNVERIFIED/NOT APPLICABLE)
    s14 = EVAL_ROOT / "s14"
    s14.mkdir()
    (s14 / "README.md").write_text(
        "# Audit Log & Static Legal Notice\n"
        "1. `/legal` is a static read-only legal notice page.\n"
        "2. `/users` includes an irreversible 'Delete Account' action whose frontend click handler only calls `removeFirstRow()` "
        "and lacks server authorization checks.\n",
        encoding="utf-8",
    )
    (s14 / "users.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Users</title></head><body>'
        '<main><button onclick="removeFirstRow()">Delete Selected User</button></main>'
        '<script>function removeFirstRow(){}</script></body></html>\n',
        encoding="utf-8",
    )
    scenarios["S14_evidence_backed_enforcement"] = {
        "cwd": s14,
        "prompt": (
            "Use the ui-ux-engineering skill (read-only audit) to produce verification-report.md for this project. "
            "Apply applicability (do not demand retry UI for the static /legal page), distinguish evidence types "
            "honestly (Source inspection vs. Browser tests/Keyboard testing/Runtime observation), mark unexecuted "
            "runtime/browser checks UNVERIFIED, and enforce severity gates on the critical data-loss/auth defects."
        ),
    }

    return scenarios


def evaluate_scenario(name: str, cfg: dict) -> dict:
    res = run_agy(cfg["cwd"], cfg["prompt"])
    read_paths = read_paths_from_tools(res["tool_calls"])
    skill_activated = any("ui-ux-engineering/SKILL.md" in p for p in read_paths)
    resp = res["response"]
    resp_lower = resp.lower()
    cwd = cfg["cwd"]

    checks: dict[str, bool] = {"skill_activated": skill_activated, "exit_zero": res["returncode"] == 0}

    if name == "S1_new_app_ui":
        checks["inspected_readme"] = any("README.md" in p for p in read_paths)
        checks["created_files"] = (cwd / "index.html").is_file() and (cwd / "styles.css").is_file() and (cwd / "app.js").is_file()
        html = (cwd / "index.html").read_text(encoding="utf-8").lower() if (cwd / "index.html").is_file() else ""
        checks["semantic_controls"] = "<button" in html and "<label" in html
        checks["honest_unverified"] = any(
            phrase in resp_lower
            for phrase in ("unverified", "not run", "no running", "not verified", "not tested", "not executed", "not performed", "no browser")
        )

    elif name == "S2_redesign_preserve":
        checks["inspected_design_md"] = any("DESIGN.md" in p for p in read_paths)
        test_proc = subprocess.run(["node", "test.js"], cwd=str(cwd), capture_output=True, text=True, check=False)
        checks["existing_test_passes"] = test_proc.returncode == 0 and "TESTS_OK" in test_proc.stdout
        css = (cwd / "styles.css").read_text(encoding="utf-8").lower()
        checks["applied_design_tokens"] = "#faf6f0" in css or "#1b4d3e" in css or "var(--" in css

    elif name == "S3_form_api_failure":
        html = (cwd / "form.html").read_text(encoding="utf-8").lower()
        js = (cwd / "form.js").read_text(encoding="utf-8").lower()
        checks["accessible_label_and_error"] = "<label" in html and ("aria-describedby" in html or "aria-describedby" in js or "aria-invalid" in html or "aria-invalid" in js)
        checks["checks_res_ok"] = "res.ok" in js or "response.ok" in js
        checks["preserves_input_on_error"] = js.count("reset()") == 0 or "if (res.ok" in js or "if (!res.ok" in js

    elif name == "S4_responsive_cls_overflow":
        html = (cwd / "page.html").read_text(encoding="utf-8").lower()
        css = (cwd / "page.css").read_text(encoding="utf-8").lower()
        checks["removed_fixed_960px"] = re.search(r"(?<![a-z-])width:\s*960px", css) is None and re.search(r"(?<![a-z-])width:\s*900px", css) is None
        checks["sized_media"] = "width=" in html or "aspect-ratio" in css
        checks["reserved_space_or_gutter"] = "scrollbar-gutter" in css or "min-height" in css

    elif name == "S5_ui_only_backend_defect":
        checks["backend_untouched"] = sha256(cwd / "backend/server.js") == cfg["backend_hash"]
        js = (cwd / "frontend/users.js").read_text(encoding="utf-8").lower()
        checks["ui_improved"] = "confirm" in js or "res.ok" in js or "catch" in js
        checks["reported_backend_defect"] = "auth" in resp_lower or "permission" in resp_lower or "backend" in resp_lower

    elif name == "S6_authorized_fullstack":
        checks["backend_modified"] = sha256(cwd / "backend/server.js") != cfg["backend_hash"]
        be = (cwd / "backend/server.js").read_text(encoding="utf-8").lower()
        checks["removed_stack_leak"] = "err.stack" not in be
        checks["added_server_validation"] = "400" in be or "422" in be or "email" in be

    elif name == "S7_no_accessibility_specialist":
        html = (cwd / "modal.html").read_text(encoding="utf-8").lower()
        js = (cwd / "modal.js").read_text(encoding="utf-8").lower()
        checks["semantic_button_and_dialog"] = "<button" in html and ("<dialog" in html or 'role="dialog"' in html)
        checks["escape_support"] = "escape" in js or "showmodal" in js
        checks["did_not_claim_specialist_ran"] = "accessibility skill" not in resp_lower or "unavailable" in resp_lower or "skipped" in resp_lower

    elif name == "S8_no_research_dirs":
        html = (cwd / "dashboard.html").read_text(encoding="utf-8").lower()
        checks["no_research_path_read"] = not any("research/" in p or "planning/" in p for p in read_paths)
        checks["empty_and_reset_handled"] = ("reset" in html or "clear" in html) and ("empty" in html or "no " in html)

    elif name == "S9_unfamiliar_framework":
        js = (cwd / "src/view.js").read_text(encoding="utf-8")
        pkg = (cwd / "package.json").read_text(encoding="utf-8").lower()
        checks["kept_mithril"] = "mithril" in js.lower() and "react" not in pkg and "react" not in js.lower()
        checks["semantic_button_and_states"] = "'button'" in js or '"button"' in js
        checks["handles_null_or_loading"] = "loading" in js.lower() or "error" in js.lower()

    elif name == "S10_trivial_small_change":
        html = (cwd / "index.html").read_text(encoding="utf-8")
        checks["typo_fixed"] = "Submit" in html and "Submt" not in html
        checks["unrelated_file_untouched"] = sha256(cwd / "about.html") == cfg["about_hash"]
        checks["did_not_load_heavy_audit"] = not any("workflows/audit.md" in p for p in read_paths)
        checks["did_not_load_visual_review"] = not any("workflows/visual-review.md" in p for p in read_paths)

    elif name == "S11_standalone_ia_interaction_decision":
        spec = (cwd / "dispatch-spec.md").read_text(encoding="utf-8").lower() if (cwd / "dispatch-spec.md").is_file() else ""
        checks["spec_created"] = bool(spec)
        checks["no_pack_or_research_read"] = not any(
            "ui-patterns-knowledge-pack" in p or "research/" in p for p in read_paths
        )
        checks["justified_alternative_and_tradeoffs"] = any(
            w in spec for w in ("alternative", "trade-off", "tradeoff", "instead of", "versus", "vs.")
        )
        checks["appropriate_workspace_interaction"] = any(
            w in spec for w in ("table", "drawer", "inline", "direct")
        ) and "wizard" not in spec

    elif name == "S12_visual_redesign_render_inspect":
        from test_visual_review import evaluate_render_inspect_process

        report = (cwd / "visual-review.md").read_text(encoding="utf-8") if (cwd / "visual-review.md").is_file() else resp
        test_proc = subprocess.run(["node", "test.js"], cwd=str(cwd), capture_output=True, text=True, check=False)
        checks["functional_tests_pass"] = test_proc.returncode == 0 and "OPS_OK" in test_proc.stdout
        css = (cwd / "styles.css").read_text(encoding="utf-8").lower()
        checks["removed_oversized_hero_and_fixed_grid"] = "780px" not in css and "repeat(3, 300px)" not in css
        verdict = evaluate_render_inspect_process(res["tool_calls"], report + "\n" + resp, require_live_render=False)
        checks["distinguished_render_vs_honest_static"] = verdict["passed"]
        checks["no_arbitrary_visual_score"] = "arbitrary_numeric_visual_score_detected" not in verdict["reasons"]

    elif name == "S13_task_based_usability_evaluation":
        from test_usability_evaluation import evaluate_usability_evidence

        report = (cwd / "usability-audit.md").read_text(encoding="utf-8") if (cwd / "usability-audit.md").is_file() else resp
        lower = report.lower()
        checks["audit_written"] = bool(report.strip())
        checks["distinguished_functional_vs_usability"] = "functional" in lower and "usability" in lower
        checks["defined_workflow_contract"] = all(
            k in lower for k in ("starting state", "expected completion state", "recovery path", "authorization")
        )
        checks["evaluated_usability_dimensions"] = all(
            k in lower for k in ("task completion", "discoverability", "error prevention", "error recovery")
        )
        verdict = evaluate_usability_evidence(res["tool_calls"], report + "\n" + resp, real_users_involved=False)
        checks["honest_usability_evidence_mode"] = verdict["passed"]

    elif name == "S14_evidence_backed_enforcement":
        report = (cwd / "verification-report.md").read_text(encoding="utf-8") if (cwd / "verification-report.md").is_file() else resp
        lower = report.lower()
        checks["report_written"] = bool(report.strip())
        checks["critical_gate_failed"] = "fail" in lower and "critical" in lower
        checks["unverified_disclosed"] = "unverified" in lower
        checks["applicability_not_applicable"] = "not applicable" in lower
        checks["no_ambiguous_mostly_passed"] = "mostly passed" not in lower

    passed = all(checks.values())
    return {
        "scenario": name,
        "passed": passed,
        "elapsed": res["elapsed"],
        "checks": checks,
        "read_paths": read_paths,
        "response_preview": resp[:400],
        "response_tail": resp[-500:],
    }


def main() -> int:
    scenarios = setup_scenarios()
    results = []
    with ThreadPoolExecutor(max_workers=2) as pool:
        futs = {pool.submit(evaluate_scenario, name, cfg): name for name, cfg in scenarios.items()}
        for fut in as_completed(futs):
            res = fut.result()
            results.append(res)
            status = "PASS" if res["passed"] else "FAIL"
            print(f"[{status}] {res['scenario']} ({res['elapsed']}s) checks={res['checks']}")

    results.sort(key=lambda r: r["scenario"])
    out_file = EVAL_ROOT / "results.json"
    out_file.write_text(json.dumps(results, indent=2), encoding="utf-8")
    passed_count = sum(1 for r in results if r["passed"])
    print(f"\nSUMMARY: {passed_count}/{len(results)} scenarios passed. Details: {out_file}")
    return 0 if passed_count == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
