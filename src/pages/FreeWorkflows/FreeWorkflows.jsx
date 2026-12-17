import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { freeWorkflows } from "@/data/freeWorkflows";

// The workflows live in the open-source wayworks repository (the `solo`
// plugin). This section points to the /free page, which helps visitors set
// them up (docs/features/content-free-workflows.md).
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
          {freeWorkflows.map((workflow) => (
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
          <Link className="notes__all" to="/free">
            Get the free workflows
            <FaArrowRight />
          </Link>
          <a className="kit__custom" href="#contact">
            Need something custom? Let&rsquo;s talk &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
