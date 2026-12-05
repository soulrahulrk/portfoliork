import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/projects";

export function ProjectCard({ project, heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  const { preview } = project;
  const Heading = heading;

  return (
    <article className="project-card">
      <Link className="project-preview-link" href={`/projects/${project.id}`} aria-label={`${project.title} case study`}>
        <div className={`project-preview preview-${preview.kind}`}>
          {preview.kind === "image" && <Image src={preview.src} alt={preview.alt} fill sizes="(max-width: 720px) 100vw, (max-width: 1000px) 50vw, 400px" />}
          {preview.kind === "flow" && (
            <div className="project-flow-steps">
              {preview.steps.map((step, index) => (
                <div key={step}>
                  {index > 0 && <ArrowDown size={13} aria-hidden="true" />}
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}
          {preview.kind === "metric" && (
            <div className="project-metric">
              <strong>{preview.value}</strong>
              <span>{preview.label}</span>
            </div>
          )}
        </div>
      </Link>
      <div className="project-card-body">
        <p className="site-kicker">{project.category}</p>
        <Heading><Link href={`/projects/${project.id}`}>{project.title}</Link></Heading>
        <p>{project.shortDescription}</p>
        <ul className="tech-list">{project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <a className="text-link" href={project.githubUrl}>Source code <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </article>
  );
}
