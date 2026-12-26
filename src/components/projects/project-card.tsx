import type { Project } from '@/lib/data/projects';
import Link from 'next/link';
import Image from 'next/image';

const covers: Record<string, [string, string, string]> = {
  'recommendation-engine': ['mint', 'Semantic search', 'SHL Assessment Recommender'],
  'placement-llm': ['lilac', 'Matching systems', 'College Placement Intelligence'],
  'qwen3-fine-tuning': ['peach', 'LLM engineering', 'Qwen3-8B Fine-Tuning'],
  'jack-rag-assistant': ['sky', 'Local RAG', 'Jack · Sci-Fi Assistant'],
  'ipl-prediction': ['lemon', 'Predictive models', 'IPL Prediction'],
  'voyage-estimation': ['aqua', 'Decision support', 'Voyage Estimation'],
};
function Cover({ project: p }: { project: Project }) {
  if (p.preview.kind === 'image')
    return (
      <div className="cover">
        <Image src={p.preview.src} fill sizes="(max-width:720px) 90vw, 380px" alt={p.preview.alt} />
      </div>
    );
  const [style, category] = covers[p.id] ?? ['mint', p.category];
  const mode = ['mint', 'lilac', 'peach', 'sky', 'lemon', 'aqua'].indexOf(style);
  return (
    <div className={'cover ' + style}>
      <div className="mono">{category}</div>
      <svg
        viewBox="0 0 360 200"
        fill="none"
        stroke="currentColor"
        strokeWidth=".95"
        aria-hidden="true"
      >
        <g transform="translate(180 115)">
          {Array.from({ length: 32 }, (_, i) => {
            const t = i / 31;
            switch (mode) {
              case 0:
                return (
                  <ellipse
                    key={i}
                    rx="88"
                    ry="40"
                    transform={'rotate(' + (t * 95 - 65) + ') translate(' + (t * 55 - 27) + ' 0)'}
                  />
                );
              case 1:
                return (
                  <rect
                    key={i}
                    x="-57"
                    y="-57"
                    width="114"
                    height="114"
                    rx="19"
                    transform={'translate(' + (t * 92 - 46) + ' 0) rotate(' + t * 110 + ')'}
                  />
                );
              case 2:
                return (
                  <path
                    key={i}
                    transform={'translate(0 ' + (t * 75 - 37) + ')'}
                    d="M-110 0 Q-55 -73 0 0 T110 0"
                  />
                );
              case 3:
                return <ellipse key={i} rx="26" ry="76" transform={'rotate(' + t * 180 + ')'} />;
              case 4:
                return (
                  <circle key={i} cx={t * 80 - 40} cy={Math.sin(t * 7) * 24} r={18 + t * 43} />
                );
              default:
                return <path key={i} d={'M-132 ' + (t * 76 - 38) + ' q52 -90 132 0 t132 0'} />;
            }
          })}
        </g>
      </svg>
    </div>
  );
}
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link className="case" href={'/projects/' + p.id}>
      <Cover project={p} />
      <h3>
        {covers[p.id]?.[2] ?? p.title}
        <span>↗</span>
      </h3>
      <p>{p.shortDescription}</p>
    </Link>
  );
}
