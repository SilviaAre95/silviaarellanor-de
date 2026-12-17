---
id: content-free-page
title: Free Material Page
status: implemented
created_at: 2026-12-17
last_modified: 2026-12-17
owner: Silvia Arellano
depends_on: [content-free-workflows, site-navigation, contact-inquiry, brand-identity]
acceptance_criteria:
  - The site serves a free-material page at /free, with the global header and footer.
  - Visitors choose Claude or ChatGPT, and the setup steps shown change to match.
  - An "About my business" form builds the visitor's note in the page, with a button that copies it.
  - Each of the four workflows has a card with its one-line outcome and a button that copies its instructions.
  - In ChatGPT mode, each card also offers its zip download from the Wayworks release.
  - A card shows a "Try it in ChatGPT" link only when a public GPT link is set for it.
  - The page states the workflows are free and that nothing typed in the form leaves the visitor's browser.
  - The page ends with a route to the Contact section for custom automation work.
  - The workflow text is pulled from the Wayworks repository at build time; if that fails, the last committed copy ships and the build still succeeds.
non_goals:
  - Store, send or track anything typed in the note form.
  - Collect emails or put the page behind a sign-up.
  - Edit or rewrite the workflows on the site; Wayworks stays their only source.
  - Run the workflows or embed a chat on the site.
  - List the material on the Products page or attach a price to it.
  - Add a primary-navigation entry (left for when there is more free material).
test_plan:
  - Visit /free at small and large widths and verify the header, footer and layout without horizontal scroll.
  - Switch between Claude and ChatGPT and verify the steps and card actions change.
  - Fill two note fields, copy the note, and verify the clipboard holds only the filled lines.
  - Copy a workflow's instructions with a note filled in and verify the note is appended.
  - In ChatGPT mode, verify each zip link points to the solo-workflows release.
  - Verify the closing action reaches the Contact section.
---

# Free Material Page

## Summary

A page at /free gives solopreneurs one link to set up Silvia's free workflows without visiting GitHub. It walks them through choosing their AI, writing the note the workflows read, and copying or downloading each workflow, then offers custom work.

## Behavior

Visitors pick Claude or ChatGPT. Claude shows the plugin install steps and each workflow's command; ChatGPT shows the Project steps and adds zip downloads. A six-field form builds an "About my business" note live, which can be copied on its own or is appended when a workflow's instructions are copied. Cards show a "Try it in ChatGPT" link only once a public GPT link is configured. The page closes with a route to Contact.

## Out of scope

The page stores, sends and tracks nothing typed into it, has no sign-up, never edits the workflow text, runs no AI, stays off the Products page and carries no price. It has no navigation entry until there is more free material.

## Open questions

## Implementation notes

Page: `src/pages/Free/Free.jsx`, route in `src/App.jsx`, styles under `.free` in `src/assets/css/index.css`. Display names, outcomes and optional GPT links: `src/data/freeWorkflows.js` (shared with the Home section). Workflow text and zip links: `src/data/workflows.json`, written by `scripts/fetch-workflows.mjs` in `prebuild` from raw.githubusercontent.com; on failure the committed snapshot ships, like the blog feed.
