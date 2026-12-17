// Site-side copy for the free solo workflows: display name, the one-line
// outcome shown on the Home section and the /free page, and an optional public
// GPT link. The workflow instructions themselves come from wayworks at build
// time (src/data/workflows.json, written by scripts/fetch-workflows.mjs).
//
// To show a "Try it in ChatGPT" button on a /free card, paste the public GPT's
// link into `gpt` (for example "https://chatgpt.com/g/g-…"). Empty hides it.
export const freeWorkflows = [
  {
    slug: "inbox",
    name: "Inbox",
    outcome:
      "Your emails sorted by what needs you today, with replies drafted in your voice. Nothing is sent for you.",
    gpt: "",
  },
  {
    slug: "onboard-client",
    name: "Client onboarding",
    outcome:
      "A welcome email, intake questions, a kickoff agenda and a first-week checklist for a new client, in one go.",
    gpt: "",
  },
  {
    slug: "repurpose",
    name: "Content repurposing",
    outcome:
      "One post, talk or call turned into LinkedIn posts, a newsletter section and short-video scripts.",
    gpt: "",
  },
  {
    slug: "weekly-review",
    name: "Weekly review",
    outcome:
      "A 15-minute check-in on wins, stuck work, money and leads, ending with next week's top 3.",
    gpt: "",
  },
];
