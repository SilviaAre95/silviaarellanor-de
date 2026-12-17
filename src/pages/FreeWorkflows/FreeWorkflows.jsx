import { FaArrowRight } from "react-icons/fa";

// The workflows themselves live in the open-source wayworks repository (the
// `solo` plugin). The site only points to the guide; it never hosts or copies
// the files (docs/features/content-free-workflows.md).
const GUIDE_URL = "https://github.com/SilviaAre95/wayworks/blob/main/docs/solo.md";

const workflows = [
  {
    name: "Inbox",
    outcome:
      "Your emails sorted by what needs you today, with replies drafted in your voice. Nothing is sent for you.",
  },
  {
    name: "Client onboarding",
    outcome:
      "A welcome email, intake questions, a kickoff agenda and a first-week checklist for a new client, in one go.",
  },
  {
    name: "Content repurposing",
    outcome:
      "One post, talk or call turned into LinkedIn posts, a newsletter section and short-video scripts.",
  },
  {
    name: "Weekly review",
    outcome: "A 15-minute check-in on wins, stuck work, money and leads, ending with next week's top 3.",
  },
];

export default function FreeWorkflows() {
  return (
    <section id="free-workflows" className="notes kit">
      <div className="wrap">
        <h2 className="notes__title">Free AI workflows for solopreneurs</h2>
        <p className="notes__lede">
          Four ready-made workflows for the busywork of a one-person business.
          They&rsquo;re free, and they work in Claude and ChatGPT.
        </p>

        <ul className="notes__list">
          {workflows.map((workflow) => (
            <li key={workflow.name}>
              <div className="post">
                <div className="post__text">
                  <h3>{workflow.name}</h3>
                  <p className="post__excerpt">{workflow.outcome}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="kit__actions">
          <a
            className="notes__all"
            href={GUIDE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get the free workflows
            <FaArrowRight />
          </a>
          <a className="kit__custom" href="#contact">
            Need something custom? Let&rsquo;s talk &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
