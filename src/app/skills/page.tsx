import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { skillGroups } from "@/lib/data/skills";

export const metadata: Metadata = { title: "Skills | Rahul Kadyan" };

export default function SkillsPage() {
  return (
    <div className="site-shell portfolio-inner">
      <header className="page-heading">
        <h1>Skills</h1>
        <p>The tools I use and where they show up in my projects.</p>
      </header>
      <div className="details-grid">
        {skillGroups.map((group) => (
          <section className="detail-panel" key={group.title}>
            <h2 className="text-xl font-bold tracking-tight">{group.title}</h2>
            <p>{group.description}</p>
            <ul className="tech-list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            <ul className="pt-2 grid gap-2">
              {group.projects.map((id) => {
                const project = projects.find((item) => item.id === id);
                return project && <li key={id}><Link className="text-link text-sm" href={`/projects/${id}`}>{project.title} <ArrowUpRight size={14} aria-hidden="true" /></Link></li>;
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
