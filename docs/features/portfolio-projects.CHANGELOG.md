# Changelog — portfolio-projects

Append-only history of changes to this feature. Newest entries appear first.

---

## 2026-12-17 — wayworks card refresh

- **Changed**: wayworks outcome figures updated to 16 plugins and 58 skills; description now mentions the free workflows for non-developers in Claude and ChatGPT.
- **Files touched**: src/pages/Projects/Projects.jsx
- **Approved via**: in-spec content update (no criteria changed)

## 2026-12-15 — getting-started guide link

- **Added**: open-source cards can link to a public getting-started guide kept in the project's own repository. The wayworks card gets a "Start here" link to `docs/start-here.md` in the wayworks repo, opening in a new tab like the Code link.
- **Non-goal added**: the site never hosts or copies a project guide.
- **Files touched**: src/pages/Projects/Projects.jsx
- **Approved via**: diff-first escape hatch

## 2026-09-07 — project order

- **Changed**: the Playtomic CDC pipeline leads and wayworks moves to second from last, at Silvia's request. Order is now CDC, Grupo Homa, Worky, wayworks, portfolio. Card grounds follow position, so the cycle re-lands as sea, chrome, abyss, sea, chrome.
- **Files touched**: src/pages/Projects/Projects.jsx

## 2026-09-07 — rebuilt to the supplied composition

- **Built from a reference**: Silvia supplied a composition for this section. Cards are now solid rectangles cycling sea / chrome / abyss, with the meta line as `Company / Year`, the title, the description, then the outcome figure set large with its label beside it, and a rule closing the card.
- **Kept**: the screenshots we already have — they sit inset at the top of each card so the colour frames them — and all five engagements with their copy, metrics, links and proprietary labelling. The reference had no images and a different project list.
- **Copy**: the heading is "Selected work" and the lede "Systems built to keep working.", both from the reference. The nav item and anchor stay `Projects` / `#projects`.
- **Contrast**: `--ink` and `--ink-soft` are per-card tokens, so the abyss card inverts as a unit — foam type at 15.09, chrome meta at 10.06. On sea and chrome everything is abyss, 5.90 and 10.06.
- **Not adopted from the reference**: the trailing "Also: …" line of lesser engagements, and its per-card technology list — we have no such field, and inventing one would be fabricating detail.
- **Files touched**: src/pages/Projects/Projects.jsx, src/assets/css/index.css

## 2026-09-07 — rebuilt on the brand system

- **Changed**: the section is restyled onto the brand layer — foam ground, abyss type, deep for secondary text and links, 6px card radius, no shadows. Replaces the white grid ground, the soft-blue accents and the shadcn card chrome.
- **Changed**: each card takes its accent as a 4px top edge, alternating sea and chrome, matching the Skills rectangles one step quieter — the screenshots already carry colour, so the cards are not filled.
- **Removed**: the dark gradient overlay on the project screenshots. §6 of the brand book has no decorative gradients; the images show as photographs.
- **Changed**: company and year move off the image (where contrast was uncontrolled) into a meta line above the title. Outcome figures are set in abyss with the accent as a rule beside them, since sea and chrome both fail as type on foam.
- **Layout**: footers are pinned to the bottom of the card so links and the proprietary label line up across a row.
- **Not changed**: all five projects, their copy, metrics, imagery, links and the proprietary labelling.
- **Files touched**: src/pages/Projects/Projects.jsx, src/assets/css/index.css

## 2026-09-07

- **Changed**: restyled onto the new brand system (see `brand-identity`) — **reverted the same day**, see the brand-identity changelog
- **Detail**: Project cards sit on foam with a hairline rule, duotoned sea artwork under grain, foam and chrome pills for organisation and year, and the §4 numeral-and-caption pairing for outcome metrics. The trailing → on the proprietary-project action is removed per §7.
- **Behaviour**: unchanged — no structure, copy, route, or interaction was altered
- **Acceptance criteria**: all re-verified against the restyled surface; none amended
- **Files touched**: src/pages/Projects/Projects.jsx

## 2026-07-27

- **Backfilled from existing code** as part of the V0 feature bank
- **Status**: implemented (inferred from code presence)
- **Acceptance criteria**: extracted behaviorally from code
- **Non-goals**: confirmed interactively with the user
- **Source commit**: `7c03f8a`
