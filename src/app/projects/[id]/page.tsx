import { Preview } from '@/components/projects/preview';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data/projects';

type ProjectPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  return project
    ? { title: `${project.title} | Rahul Kadyan`, description: project.shortDescription }
    : {};
}

export default async function ProjectDetails({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();

  const steps = [
    ['Inputs', project.architecture.inputs],
    ['Processing', project.architecture.processing],
    ['Model or rules', project.architecture.model],
    ['Decision', project.architecture.decision],
    ['Outputs', project.architecture.output],
  ] as const;

  return (
    <article className="site-shell portfolio-inner">
      <Link href="/projects" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>
      <header className="page-heading">
        <p className="site-kicker">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.fullDescription}</p>
        {project.demoScope && <p><strong>Browser demo</strong> · {project.demoScope}</p>}
        {project.hostedScope && <p><strong>Live app</strong> · {project.hostedScope}{' '}
          <a className="text-link" href="https://github.com/soulrahulrk/rahul-live-tools">Backend and tests ↗</a></p>}
        <ul className="tech-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="detail-buttons">
          <a className="portfolio-button primary-button" href={project.liveUrl ?? '/demos/' + project.id + '.html'}>
            {project.liveUrl ? 'Open app ↗' : 'Try live demo ↗'}
          </a>
          <Preview inline id={project.id} title={project.title} url={project.githubUrl} />
          {project.liveUrl && project.hasApiDocs && (
            <a href={project.liveUrl + '/docs'} className="text-link">
              API docs <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          <a href={project.githubUrl} className="text-link">
            View source code <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </header>
      <section className="portfolio-section">
        <div className="section-heading">
          <h2>How it works</h2>
        </div>
        <ol className="architecture-grid">
          {steps.map(([stage, items]) => (
            <li key={stage}>
              <h3>{stage}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <section className="portfolio-section">
        <div className="section-heading">
          <h2>Implementation</h2>
        </div>
        <div className="details-grid">
          <div className="detail-panel">
            <h3>Data and methods</h3>
            <p>{project.details.dataset}</p>
            <ul className="plain-list">
              {project.details.featureEngineering.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="tech-list">
              {project.details.algorithms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="detail-panel">
            <h3>Outcome</h3>
            <p>{project.impact}</p>
            {!!project.metrics.length && (
              <dl className="metrics-list">
                {project.metrics.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="detail-panel">
            <h3>Trade-offs</h3>
            <p>{project.details.challenges}</p>
          </div>
          <div className="detail-panel">
            <h3>Next steps</h3>
            <p>{project.details.futureImprovements}</p>
          </div>
        </div>
      </section>
    </article>
  );
}
