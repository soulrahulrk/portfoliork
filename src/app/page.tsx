import Link from 'next/link';
import { Hero } from '@/components/hero';
import { ProjectCard } from '@/components/projects/project-card';
import { projects } from '@/lib/data/projects';
import { experience } from '@/lib/data/experience';
import { toolGroups } from '@/lib/data/profile';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="shell block" id="work">
        <div className="section-head">
          <h2>Selected projects</h2>
          <Link href="/projects">All projects ↗</Link>
        </div>
        <div className="cards">
          {['recommendation-engine', 'placement-llm', 'qwen3-fine-tuning'].map((id) => (
            <ProjectCard key={id} project={projects.find((p) => p.id === id)!} />
          ))}
        </div>
      </section>
      <section className="shell block">
        <div className="section-head">
          <h2>Experience</h2>
          <Link href="/experience">Full history ↗</Link>
        </div>
        {experience.map((e) => (
          <article key={e.id} className="row">
            <span className="mono">{e.duration}</span>
            <div>
              <h3>{e.company}</h3>
              {e.role}
            </div>
            <p>{e.description}</p>
          </article>
        ))}
      </section>
      <section className="shell block">
        <div className="section-head">
          <h2>Tools I use</h2>
          <Link href="/skills">Skills by project ↗</Link>
        </div>
        <div className="cards">
          {toolGroups.map((g) => (
            <article key={g.name}>
              <h3>{g.name}</h3>
              <p>{g.tools.join(' · ')}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
