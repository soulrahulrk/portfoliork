import { projects } from '@/lib/data/projects';
import { ProjectCard } from '@/components/projects/project-card';
import { Explorer } from '@/components/projects/explorer';
export const metadata = { title: 'Projects | Rahul Kadyan' };
export default function Projects() {
  return (
    <div className="shell portfolio-inner">
      <header className="page-heading">
        <h1>Projects</h1>
        <p>
          Try a browser demo, inspect the project output or open a case study. Each demo runs
          locally with examples from its repository.
        </p>
      </header>
      <Explorer
        cards={projects.map((project) => ({
          id: project.id,
          node: <ProjectCard project={project} />,
        }))}
      />
    </div>
  );
}
