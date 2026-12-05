import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/data/projects";
import { experience } from "@/lib/data/experience";
import { profile, toolGroups } from "@/lib/data/profile";

export default function Home() {
  return (
    <div className="site-shell">
      <section className="portfolio-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="site-kicker hero-role">{profile.role}</p>
          <h1 id="hero-title">Rahul<br />Kadyan<span>.</span></h1>
          <p className="hero-description">I build LLM applications, retrieval pipelines, and Python backend services. I’m a {profile.currentPosition}.</p>
          <div className="action-row">
            <a className="portfolio-button primary-button" href="#work">See my work <ArrowDown size={17} aria-hidden="true" /></a>
            <Link className="portfolio-button secondary-button" href="/resume">View résumé <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <p className="hero-location"><MapPin size={15} aria-hidden="true" /> {profile.location}</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Image src="/images/signal-work.webp" alt="" fill sizes="(max-width: 720px) 100vw, (max-width: 1200px) 53vw, 650px" preload />
        </div>
      </section>

      <section id="work" className="portfolio-section" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <Link href="/projects" className="text-link">All projects <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="portfolio-section experience-section" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
          <Link href="/experience" className="text-link">Full experience <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-row" key={item.id}>
              <p className="site-kicker">{item.duration}</p>
              <div><h3>{item.role}</h3><p>{item.company}</p></div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section" aria-labelledby="tools-title">
        <div className="section-heading">
          <h2 id="tools-title">Tools I use</h2>
          <Link href="/skills" className="text-link">All skills <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="tool-grid">
          {toolGroups.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <ul className="tech-list">{group.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-panel" id="contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Let’s talk.</h2>
          <p>Reach out about AI development, ML projects, or collaboration.</p>
        </div>
        <div className="action-row">
          <a className="portfolio-button primary-button" href={profile.linkedin}>Connect on LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className="portfolio-button secondary-button" href={"mailto:" + profile.email}>Email <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
    </div>
  );
}
