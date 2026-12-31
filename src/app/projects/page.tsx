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
          Explore seven live apps and three browser demos. Open a case study for model results,
          limitations and source code.
        </p>
      </header>
      <Explorer
        cards={projects.map((project) => ({
          id: project.id,
          search: [
            project.title,
            project.category,
            project.shortDescription,
            ...project.tags,
            ...project.architecture.model,
          ]
            .join(' ')
            .toLowerCase(),
          live: Boolean(project.liveUrl),
          node: <ProjectCard project={project} />,
        }))}
      />
    </div>
  );
}
