// Fetches the free solo workflows from the wayworks repository at build time
// and writes src/data/workflows.json for the /free page. Wayworks is the only
// source of the workflow text; the site never edits it
// (docs/features/content-free-page.md). On any failure it exits 0 without
// touching the file, so the committed snapshot ships instead of failing the
// build, the same contract as scripts/fetch-blog.mjs.
import { writeFileSync } from "fs";

const BASE =
  "https://raw.githubusercontent.com/SilviaAre95/wayworks/main/plugins/solo/skills";
const RELEASE =
  "https://github.com/SilviaAre95/wayworks/releases/download/solo-workflows";
const OUT = new URL("../src/data/workflows.json", import.meta.url);

// Display order and names. The slug is the skill's folder in wayworks.
const WORKFLOWS = [
  { slug: "inbox", name: "Inbox" },
  { slug: "onboard-client", name: "Client onboarding" },
  { slug: "repurpose", name: "Content repurposing" },
  { slug: "weekly-review", name: "Weekly review" },
];

// Splits a SKILL.md into its frontmatter description and the body below the
// second `---`, which is the part that works as plain instructions anywhere.
const parse = (md) => {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error("no frontmatter");
  const desc = m[1].match(/^description:\s*(.+)$/m);
  if (!desc) throw new Error("no description");
  const description = desc[1].trim().replace(/^["']|["']$/g, "");
  const instructions = m[2].trim();
  if (!instructions) throw new Error("empty body");
  return { description, instructions };
};

try {
  const workflows = [];
  for (const { slug, name } of WORKFLOWS) {
    const res = await fetch(`${BASE}/${slug}/SKILL.md`);
    if (!res.ok) throw new Error(`${slug}: HTTP ${res.status}`);
    workflows.push({
      slug,
      name,
      ...parse(await res.text()),
      zip: `${RELEASE}/solo-${slug}.zip`,
    });
  }
  writeFileSync(OUT, JSON.stringify(workflows, null, 2) + "\n");
  console.log(`fetch-workflows: wrote ${workflows.length} workflows`);
} catch (err) {
  console.warn(`fetch-workflows: kept committed snapshot (${err.message})`);
}
