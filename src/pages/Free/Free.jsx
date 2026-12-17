import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheck, FaCopy, FaDownload } from "react-icons/fa";
import { freeWorkflows } from "@/data/freeWorkflows";
// Generated at build time from wayworks by scripts/fetch-workflows.mjs; the
// committed copy is the fallback when GitHub is unreachable.
import fetched from "@/data/workflows.json";

// docs/features/content-free-page.md. No setup questions: the workflows ask,
// only if they need to, while they're in use.

const byslug = Object.fromEntries(fetched.map((w) => [w.slug, w]));
const workflows = freeWorkflows
  .filter((w) => byslug[w.slug])
  .map((w) => ({ ...w, ...byslug[w.slug] }));

// Clipboard API where allowed, with the textarea fallback for older browsers
// and non-secure contexts.
const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  }
};

function CopyButton({ text, label, className = "free__btn", disabled = false }) {
  const [state, setState] = useState("idle");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    const ok = await copyText(text);
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2500);
  };

  return (
    <button type="button" className={className} onClick={onClick} disabled={disabled}>
      {state === "copied" ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
      {state === "copied" ? "Copied" : state === "failed" ? "Copy failed, select the text instead" : label}
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Copied to clipboard" : ""}
      </span>
    </button>
  );
}

const SETUP = {
  claude: [
    <>In the Claude desktop app, open <strong>Customize</strong>, then <strong>Plugins</strong>.</>,
    <>Click <strong>Add</strong>, then <strong>Add marketplace</strong>, and type <code>SilviaAre95/wayworks</code>.</>,
    <>Install <strong>solo</strong> and make sure it&rsquo;s switched on.</>,
    <>Start a chat and type a workflow&rsquo;s command, such as <code>/solo:inbox</code>, then paste what it should work on.</>,
  ],
  chatgpt: [
    <>In ChatGPT, create a <strong>Project</strong> (or a custom GPT) for the workflow, for example &ldquo;Inbox&rdquo;.</>,
    <>Click <strong>Copy instructions</strong> on the workflow below.</>,
    <>Paste it into the project&rsquo;s <strong>instructions</strong> and save.</>,
    <>Start a chat in that project and say what you need, for example &ldquo;here are today&rsquo;s emails&rdquo;.</>,
  ],
};

export default function Free() {
  const [ai, setAi] = useState("claude");

  useEffect(() => {
    const previous = document.title;
    document.title = "Free AI workflows for solopreneurs | Silvia Arellano";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <section className="free">
      <div className="wrap">
        <h1 className="free__title">Free AI workflows for solopreneurs</h1>
        <p className="free__lede">
          Four ready-made workflows for the busywork of a one-person business. They&rsquo;re
          free, they work in Claude and ChatGPT, and there&rsquo;s nothing to fill in: pick one and
          go. Each workflow learns how you work as you use it.
        </p>

        <ol className="free__steps">
          <li className="free__step">
            <h2>
              <span className="free__num">1</span> Which AI do you use?
            </h2>
            <div className="free__toggle" role="group" aria-label="Choose your AI">
              {[
                ["claude", "Claude"],
                ["chatgpt", "ChatGPT"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={ai === id}
                  onClick={() => setAi(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <ol className="free__how">
              {SETUP[ai].map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
            {ai === "claude" && (
              <p className="free__aside">
                Using Claude in the browser instead? Create a <strong>Project</strong>, paste a
                workflow&rsquo;s instructions into its instructions, and chat there.
              </p>
            )}
          </li>

          <li className="free__step">
            <h2>
              <span className="free__num">2</span> Pick a workflow
            </h2>
            <ul className="free__cards">
              {workflows.map((w) => (
                <li className="free__card" key={w.slug}>
                  <h3>{w.name}</h3>
                  <p>{w.outcome}</p>
                  {ai === "claude" && (
                    <p className="free__cmd">
                      In Claude, type <code>/solo:{w.slug}</code>
                    </p>
                  )}
                  <div className="free__actions">
                    <CopyButton text={w.instructions} label="Copy instructions" />
                    {ai === "chatgpt" && (
                      <a className="free__link" href={w.zip} download>
                        <FaDownload aria-hidden="true" />
                        Download for upload
                      </a>
                    )}
                    {ai === "chatgpt" && w.gpt && (
                      <a className="free__link" href={w.gpt} target="_blank" rel="noopener noreferrer">
                        Try it in ChatGPT
                        <FaArrowRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            {ai === "chatgpt" && (
              <p className="free__aside">
                &ldquo;Download for upload&rdquo; is for ChatGPT plans that let you upload a
                skill file. Upload the zip as it is, without unzipping it. On other plans, use
                Copy instructions.
              </p>
            )}
          </li>
        </ol>

        <div className="free__end">
          <p>
            These four are a start. If other repeat work eats your week, such as proposals,
            invoice follow-ups or bookings, I can build workflows around how you work.
          </p>
          <Link className="notes__all" to="/#contact">
            Talk to me about custom workflows
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
