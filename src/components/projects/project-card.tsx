import type { Project } from '@/lib/data/projects';
import Link from 'next/link';
import { Preview } from './preview';
import { ArrowUpRight } from 'lucide-react';
const labels: Record<string, string> = {
  'qwen3-fine-tuning': 'Qwen3-8B Fine-Tuning',
  'jack-rag-assistant': 'Jack · Sci-Fi Assistant',
  'ai-csv-importer': 'AI CSV Importer',
  'voyage-estimation': 'Voyage Estimation',
};
export function ProjectCard({ project: p }: { project: Project }) {
  const title = labels[p.id] ?? p.title;
  return (
    <article className="project">
      <Preview id={p.id} title={title} url={p.githubUrl} />
      <Link className="case" href={'/projects/' + p.id}>
        <h3>
          {title}
          <ArrowUpRight className="shrink-0" size={20} />
        </h3>
        <p>{p.shortDescription}</p>
      </Link>
      <div className="tools">{p.tags.slice(0, 3).join('  ·  ')}</div>
      <div className="demo-links">
        <a href={p.liveUrl ?? '/demos/' + p.id + '.html'}>{p.liveUrl ? 'Open app ↗' : 'Try live demo ↗'}</a>
        <Link href={'/projects/' + p.id}>Case study →</Link>
      </div>
    </article>
  );
}
