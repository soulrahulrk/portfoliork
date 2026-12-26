import Link from 'next/link';
import { Hero } from '@/components/hero';
import { Profiles } from '@/components/profiles';
import { ProjectCard } from '@/components/projects/project-card';
import { projects } from '@/lib/data/projects';
import { experience } from '@/lib/data/experience';
import { toolGroups } from '@/lib/data/profile';
import AnimatedContent from '@/components/ui/animated-content';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="shell block" id="work">
        <div className="section-head">
          <h2>Selected projects</h2>
          <Link href="/projects">All {projects.length} projects ↗</Link>
        </div>
        <AnimatedContent
          distance={32}
          initialOpacity={0.25}
          threshold={0.03}
          duration={0.7}
          stagger={0.09}
          className="cards"
        >
          {['deskly', 'recommendation-engine', 'qwen3-fine-tuning'].map((id) => (
            <ProjectCard key={id} project={projects.find((p) => p.id === id)!} />
          ))}
        </AnimatedContent>
      </section>
      <section className="shell block">
        <div className="section-head">
          <h2>Experience</h2>
          <Link href="/experience">Full history ↗</Link>
        </div>
        <AnimatedContent distance={22} stagger={0.09} duration={0.65}>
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
        </AnimatedContent>
      </section>
      <section className="shell block">
        <div className="section-head">
          <h2>Tools I use</h2>
          <Link href="/skills">Skills by project ↗</Link>
        </div>
        <AnimatedContent distance={24} duration={0.6} stagger={0.08} className="cards">
          {toolGroups.map((g) => (
            <article key={g.name}>
              <h3>{g.name}</h3>
              <p>{g.tools.join(' · ')}</p>
            </article>
          ))}
        </AnimatedContent>
      </section>
      <Profiles />
    </>
  );
}
