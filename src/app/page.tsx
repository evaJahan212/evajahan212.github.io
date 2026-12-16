import { ArrowDown, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { profile as p, highlights, skills, projects } from "@/data";
import Games from "@/components/Games";
import ProjectPreview from "@/components/ProjectPreview";
import { Art } from "@/components/Art";
import {
  ProjectShowcase,
  JourneyTabs,
  ContactForm,
  Reveal,
} from "@/components/Interactive";
function Hero() {
  return (
    <>
      <section id="home" className="grid12 hero">
        <div>
          <small className="status">{p.status}</small>
          <h1>
            {p.name}
            <span>.</span>
          </h1>
          <h2>{p.role}</h2>
          <p>{p.intro}</p>
          <div className="flex flex-wrap gap-4">
            <a className="btn" href="#projects">
              View projects <ArrowDown />
            </a>
            <a className="btn ghost" href="#contact">
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <div className="links">
            <small>
              <MapPin />
              {p.location}
            </small>
            <a href={p.github}>
              GitHub <ArrowUpRight />
            </a>
            <a href={p.linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
            <a href="/Eva-Jahan-CV.pdf" download>
              Download CV <ArrowDown />
            </a>
          </div>
        </div>
        <figure aria-label="Portrait placeholder, Eva Jahan monogram">
          <Art />
        </figure>
      </section>
      <dl>
        {highlights.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
function SkillAccordion() {
  return skills.map(([title, items]) => (
    <details key={title}>
      <summary>
        {title}
        <Plus />
      </summary>
      <p>{items}</p>
    </details>
  ));
}
export default function Home() {
  return (
    <>
      <Hero />
      <Reveal id="about" className="split">
        <h2>
          <small>01 / Profile</small>About me
        </h2>
        <div>
          <p className="lead">{p.about}</p>
          <small>Languages · {p.languages}</small>
        </div>
      </Reveal>
      <Reveal id="projects">
        <h2>
          <small>02 / Portfolio</small>Selected work
        </h2>
        <ProjectShowcase>
          {projects.map((project, i) => (
            <ProjectPreview key={project.slug} project={project} index={i} />
          ))}
        </ProjectShowcase>
      </Reveal>
      <Reveal id="skills" className="split">
        <h2>
          <small>03 / Skills</small>Technical toolkit
        </h2>
        <div>
          <SkillAccordion />
        </div>
      </Reveal>
      <Reveal id="journey">
        <h2>
          <small>04 / Recognition & experience</small>My journey
        </h2>
        <JourneyTabs />
      </Reveal>
      <Reveal id="interests" className="split">
        <h2>
          <small>05 / Looking ahead</small>Career interests
        </h2>
        <div>
          {p.interests.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal id="games" className="split">
        <h2>
          <small>06 / Play</small>Mini-games
        </h2>
        <Games />
      </Reveal>
      <Reveal id="contact" className="split">
        <ContactForm />
      </Reveal>
    </>
  );
}
