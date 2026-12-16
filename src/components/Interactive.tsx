"use client";
import { useState, Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Plus, Copy } from "lucide-react";
import { projects, filters, journey, profile as p, type Entry } from "@/data";
export function Reveal(props: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      {...props}
      initial={false}
      whileInView={reduced ? {} : { opacity: [0.74, 1], y: [10, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    />
  );
}
function ProjectFilter({
  value,
  select,
}: {
  value: string;
  select: (name: string) => void;
}) {
  return (
    <div className="choices">
      {filters.map((f) => (
        <button key={f} aria-pressed={value === f} onClick={() => select(f)}>
          {f}
        </button>
      ))}
    </div>
  );
}
export function ProjectShowcase({ children }: { children: ReactNode }) {
  const [filter, select] = useState("All");
  const list = projects.filter(
    (p) => filter === "All" || filter === p.category,
  );
  const art = Children.toArray(children);
  return (
    <>
      <ProjectFilter value={filter} select={select} />
      <div role="status" className={list.length ? "sr-only" : ""}>
        {list.length ? list.length + " projects" : "No matching projects"}
      </div>
      {list.map((project) => {
        const i = projects.indexOf(project);
        return (
          <article key={project.slug} className="project grid12">
            <figure>
              {art[i]}
              <figcaption>Concept illustration</figcaption>
            </figure>
            <div>
              <small>
                0{i + 1} / {project.category}
              </small>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tools">{project.tools}</div>
              <Link href={"/projects/" + project.slug}>
                View case study <ArrowUpRight />
              </Link>
            </div>
          </article>
        );
      })}
    </>
  );
}
function AchievementTimeline({ entries }: { entries: Entry[] }) {
  return entries.map(([date, title, info], i) => (
    <details key={info} open={i === 0}>
      <summary>
        <small>{date}</small>
        {title}
        <Plus />
      </summary>
      <p>{info}</p>
    </details>
  ));
}
const tabs = ["Achievements", "Education", "Leadership", "Development"];
export function JourneyTabs() {
  const [tab, set] = useState(0);
  return (
    <>
      <div role="tablist" aria-label="Journey" className="choices">
        {tabs.map((name, i) => (
          <button
            key={name}
            id={"tab" + i}
            role="tab"
            aria-selected={tab === i}
            aria-controls="timeline"
            tabIndex={tab === i ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const next: Record<string, number> = {
                ArrowRight: (i + 1) % tabs.length,
                ArrowLeft: (i + tabs.length - 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              };
              if (e.key in next) {
                e.preventDefault();
                set(next[e.key]);
                document.getElementById("tab" + next[e.key])?.focus();
              }
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="timeline"
        aria-labelledby={"tab" + tab}
        tabIndex={0}
      >
        <AchievementTimeline key={tab} entries={journey[tabs[tab]]} />
      </div>
    </>
  );
}
export function ContactForm() {
  const [copy, setCopy] = useState(""),
    [busy, setBusy] = useState(false),
    [message, status] = useState("");
  return (
    <div>
      <div>
        <h2>
          <small>06 / Contact</small>Get in touch
        </h2>
        <a href={"mailto:" + p.email}>{p.email}</a>
        <button
          aria-label="Copy email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(p.email);
              setCopy("Email copied");
            } catch {
              setCopy("Select the address to copy it manually.");
            }
          }}
        >
          <Copy />
        </button>
        <div role="status">{copy}</div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const values = ["Name", "Email", "Subject", "Message"].map((k) =>
            String(data.get(k)).trim(),
          );
          if (values.some((v) => !v)) {
            status("Please fill in all four fields.");
            return;
          }
          const [name, email, subject, body] = values;
          setBusy(true);
          status("Preparing draft…");
          setTimeout(() => {
            try {
              location.href =
                "mailto:" +
                p.email +
                "?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(body + "\n\n" + name + "\n" + email);
              status(
                "Send from your email app. If it didn’t open, copy my address and email me directly.",
              );
            } catch {
              status("Unable to open a draft. Please email me directly.");
            } finally {
              setBusy(false);
            }
          }, 180);
        }}
      >
        <p>This opens a draft in your email app. You’ll send it from there.</p>
        {["Name", "Email", "Subject", "Message"].map((k) => (
          <label key={k}>
            {k}
            {k === "Message" ? (
              <textarea name={k} rows={5} required maxLength={1200} />
            ) : (
              <input
                name={k}
                type={k === "Email" ? "email" : "text"}
                autoComplete={k === "Subject" ? "off" : k.toLowerCase()}
                required
                maxLength={120}
              />
            )}
          </label>
        ))}
        <button className="btn" disabled={busy}>
          {busy ? "Preparing…" : "Open email app"} <ArrowUpRight />
        </button>
        <p role="status">{message}</p>
      </form>
    </div>
  );
}
