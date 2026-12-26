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
          Open an app to use your own data or try a browser demo with examples. Each case study explains what runs online and what the original project covers.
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
