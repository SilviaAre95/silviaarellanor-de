# Changelog — content-free-workflows

Append-only history of changes to this feature. Newest entries appear first.

---

## 2026-12-17 — points to /free

- **Changed**: the primary action now opens the /free page instead of the Wayworks guide on GitHub.
- **Non-goal changed**: "host, copy or offer downloads of the workflow files" became "edit or rewrite the workflows on the site; Wayworks stays their only source", so /free can show synced workflow text.
- **Files touched**: src/pages/FreeWorkflows/FreeWorkflows.jsx, src/data/freeWorkflows.js
- **Approved via**: diff-first escape hatch

## 2026-12-17 — section added

- **Added**: Home page section between Blog and Contact promoting the free `solo` workflows (inbox, client onboarding, content repurposing, weekly review), stating they are free and work in Claude and ChatGPT. Primary action opens the Wayworks setup guide (`docs/solo.md`) in a new tab; secondary action reaches the Contact section.
- **Files touched**: src/pages/FreeWorkflows/FreeWorkflows.jsx, src/App.jsx, src/assets/css/index.css
- **Approved via**: new-feature scaffold, approved by Silvia in chat
