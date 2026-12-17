---
id: content-free-workflows
title: Free Workflows
status: implemented
created_at: 2026-12-17
last_modified: 2026-12-17
owner: Silvia Arellano
depends_on: [portfolio-projects, contact-inquiry, brand-identity]
acceptance_criteria:
  - The Home page presents a free-workflows section between the Blog and Contact sections.
  - The section names the four solopreneur workflows (inbox, client onboarding, content repurposing, weekly review), each with a one-line outcome.
  - The section states that the workflows are free and work in Claude and ChatGPT.
  - A primary action opens the /free page.
  - A secondary action takes visitors to the Contact section for custom automation work.
  - The section uses the closed palette; links on light grounds use --deep.
non_goals:
  - Edit or rewrite the workflows on the site; Wayworks stays their only source.
  - Collect emails or put the workflows behind a sign-up.
  - Add the section to the primary navigation.
  - List the workflows on the Products page or attach a price to them.
  - Run the workflows or embed a chat on the site.
test_plan:
  - Visit the Home page at small and large widths and verify the section sits between Blog and Contact.
  - Verify the four workflows and the "free, works in Claude and ChatGPT" statement are visible.
  - Activate the primary action and verify it opens the /free page.
  - Activate the secondary action and verify it reaches the Contact section.
---

# Free Workflows

## Summary

A Home page section promotes Silvia's free AI workflows for solopreneurs, published as the `solo` plugin in the open-source Wayworks repository. It gives visitors something useful for free and leads naturally to custom automation work.

## Behavior

Between the Blog and Contact sections, visitors see a short heading and lede, the four workflows with one-line outcomes, and a note that they are free and work in Claude and ChatGPT. A primary action opens the /free page, which walks visitors through setup. A secondary action scrolls to the Contact section for visitors who want something custom.

## Out of scope

The site does not edit the workflow text (Wayworks stays its only source), gate it behind an email, list them on the Products page, price them, run them, or add a navigation entry for the section. 

## Open questions

## Implementation notes

Implemented in `src/pages/FreeWorkflows/FreeWorkflows.jsx` (names and outcomes from `src/data/freeWorkflows.js`) and mounted in `src/App.jsx`. It reuses the Blog section's `.notes` layout and `.notes__all` pill for the primary action; the `.kit` rules in `src/assets/css/index.css` add only the two-action row and the secondary link (`--deep` on foam). Anchor: `#free-workflows`.
