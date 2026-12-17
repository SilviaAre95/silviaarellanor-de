# Changelog — content-free-page

Append-only history of changes to this feature. Newest entries appear first.

---

## 2026-12-17 — no setup form

- **Removed**: the "About my business" form and note preview. Copy instructions now copies the workflow text only. The page is two steps: pick your AI, pick a workflow.
- **Changed**: lede says there's nothing to fill in; the workflows (wayworks solo 1.1.0) ask, only if needed, at the end of a run.
- **Non-goal changed**: "store, send or track anything typed in the note form" became "ask visitors for information about themselves or their business".
- **Files touched**: src/pages/Free/Free.jsx, src/assets/css/index.css
- **Approved via**: diff-first escape hatch

## 2026-12-17 — page added

- **Added**: /free page with Claude/ChatGPT setup toggle, an in-browser "About my business" note builder with copy, one card per workflow with copy-instructions (note appended when filled), zip downloads in ChatGPT mode, optional GPT links, and a closing route to Contact. Workflow text synced from wayworks at build time.
- **Files touched**: src/pages/Free/Free.jsx, src/App.jsx, src/assets/css/index.css, src/data/freeWorkflows.js, src/data/workflows.json, scripts/fetch-workflows.mjs, package.json
- **Approved via**: new-feature scaffold, approved by Silvia in chat
