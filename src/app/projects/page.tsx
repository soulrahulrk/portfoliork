import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = { title: "Projects | Rahul Kadyan", description: "Eight projects in applied AI, predictive modeling, decision support, and full-stack development." };

export default function ProjectsPage() {
  return (
    <div className="site-shell portfolio-inner">
      <header className="page-heading">
        <h1>Projects</h1>
        <p>Case studies, technical details, and source code for my work in applied AI and software development.</p>
      </header>
      <div className="project-grid">
        {projects.map((project) => <ProjectCard key={project.id} project={project} heading="h2" />)}
      </div>
    </div>
  );
}
