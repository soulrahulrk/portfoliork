import { projects } from '@/lib/data/projects';
import { ProjectCard } from '@/components/projects/project-card';
export const metadata = { title: 'Projects | Rahul Kadyan' };
export default function Projects() {
  return (
    <div className="shell portfolio-inner">
      <header className="page-heading">
        <h1>Projects</h1>
        <p>Explore the data, design decisions and code behind each project.</p>
      </header>
      <div className="cards">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
