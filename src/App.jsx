import { useEffect, useState } from "react";
import AgentRun from "./AgentRun";
import Crew from "./Crew";
import { reducedMotion, useSeen } from "./motion";
import {
  agents, azzera, earlierJobs, education, email, github, harnessUrl,
  linkedin, otherProjects, phone, skills, toolAccess, x,
} from "./content";

const Out = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
);

// Counts up to figures such as "35%" or "10K+" the first time they are seen.
function Figure({ value }) {
  const [ref, seen] = useSeen(0.8);
  const end = parseInt(value, 10);
  const [n, setN] = useState(() => (seen ? end : 0));
  useEffect(() => {
    if (!seen || reducedMotion()) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1100, 1);
      setN(Math.round(end * (1 - (1 - t) ** 4)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, end]);
  return (
    <dd ref={ref}>
      <span aria-hidden="true">{n}{value.replace(/^\d+/, "")}</span>
      <span className="sr">{value}</span>
    </dd>
  );
}

export default function App() {
  const [tableRef, tableSeen] = useSeen(0.35);
  const [cheer, setCheer] = useState(false);
  const cheerOn = { onPointerEnter: () => setCheer(true), onPointerLeave: () => setCheer(false), onFocus: () => setCheer(true), onBlur: () => setCheer(false) };
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="hero" id="top">
        <nav className="wrap" aria-label="Main">
          <a className="name" href="#top">Shivam Patel</a>
          <div className="links">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 aria-label="I build AI agents and get them into production.">
              {["I build AI agents", "and get them", "into production."].map((line) => (
                <span className="line" key={line} aria-hidden="true"><span>{line} </span></span>
              ))}
            </h1>
            <p>
              I'm an AI engineer in Toronto, Ontario, with 3+ years of experience. I work on multi-agent
              systems, MCP servers and RAG, and the full-stack products around them.
            </p>
            <div className="actions">
              <a className="btn" href={`mailto:${email}`}>Email me</a>
              <Out className="btn plain" href={github}>GitHub</Out>
              <Out className="btn plain" href={linkedin}>LinkedIn</Out>
              <Out className="btn plain" href={x}>X</Out>
            </div>
            <p className="open">Open to AI engineering roles in Toronto or remote.</p>
          </div>
          <div>
            <AgentRun />
            <p className="run-note">
              A shortened replay of <Out href={harnessUrl}>my coding agent</Out>. It asks before
              every edit and command, so the next step is yours.
              And if you click an agent, it flies.
            </p>
          </div>
        </div>
      </header>

      <main id="main">
        <section id="work" className="wrap work">
          <h2>Work</h2>
          <article className="azzera">
            <header>
              <h3>{azzera.company}</h3>
              <p>{azzera.role}<br />{azzera.when}<br />{azzera.where}</p>
            </header>
            <dl>
              {azzera.results.map((r) => (
                <div key={r.figure}><dt>{r.label}</dt><Figure value={r.figure} /></div>
              ))}
            </dl>
            <ul>{azzera.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </article>
          <div className="earlier">
            {earlierJobs.map((j) => (
              <article key={j.company}>
                <h3>{j.company}</h3>
                <p>{j.role}, {j.when}<br />{j.where}{j.note && <><br />{j.note}</>}</p>
                <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="wrap">
            <h2>Projects</h2>
            <article className="harness">
              <div>
                <h3>Coding Agent Harness</h3>
                <p>
                  An open source coding agent for the terminal, written from scratch in about 500
                  lines of TypeScript with no agent framework. A main agent hands work to a solver,
                  a tester and a reviewer, for up to three rounds, until the tests and review pass.
                </p>
                <p>
                  Each agent gets only the tools its job needs, and the limit is enforced in code.
                  Separate histories for each worker and automatic compaction keep long sessions
                  inside the model's context window.
                </p>
                <p className="tech">TypeScript, Node.js, OpenAI Responses API</p>
                <Out className="btn light" href={harnessUrl} aria-label="Coding Agent Harness on GitHub">View code on GitHub</Out>
              </div>
              <table ref={tableRef} className={tableSeen ? "seen" : ""}>
                <caption>Which agent can do what</caption>
                <thead>
                  <tr><td />{agents.map((a) => <th key={a} scope="col">{a}</th>)}</tr>
                </thead>
                <tbody>
                  {toolAccess.map((t, row) => (
                    <tr key={t.tool} style={{ "--row": row }}>
                      <th scope="row">{t.tool}{t.asks && <small>asks you first</small>}</th>
                      {agents.map((a) => (
                        <td key={a}>
                          <span className={t.who.includes(a) ? `dot ${a.toLowerCase()}` : "dot"}>
                            <span className="sr">{t.who.includes(a) ? "Yes" : "No"}</span>
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
            <div className="others">
              {otherProjects.map((p) => (
                <article key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <p className="tech">{p.tech}</p>
                  {p.link && <Out href={p.link} aria-label={`${p.title} on GitHub`}>View code on GitHub</Out>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="wrap skills">
          <h2>Skills</h2>
          <dl>
            {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <h2>Education</h2>
          <dl>
            {education.map(([d, s, y]) => <div key={d}><dt>{y}</dt><dd><strong>{d}</strong><br />{s}</dd></div>)}
          </dl>
        </section>
      </main>

      <footer id="contact" className="contact">
        <Crew className="footer-crew" active={cheer ? agents : []} mood={cheer ? "happy" : "calm"} />
        <div className="wrap">
          <h2>Hiring for an AI or full‑stack role? Let's talk.</h2>
          <a className="big" {...cheerOn} href={`mailto:${email}`}>{email}</a>
          <div className="contact-links">
            <a href="tel:+14383046898">{phone}</a>
            <Out href={linkedin}>LinkedIn</Out>
            <Out href={github}>GitHub</Out>
            <Out href={x}>X</Out>
          </div>
        </div>
      </footer>
    </>
  );
}
