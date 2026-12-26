'use client';
import { useState } from 'react';
import type { ReactNode } from 'react';
const groups: Record<string, string[]> = {
  'AI & retrieval': [
    'sms',
    'qwen3-fine-tuning',
    'recommendation-engine',
    'jack-rag-assistant',
    'ai-csv-importer',
  ],
  'Prediction & decisions': ['demand', 'ipl-prediction', 'placement-llm', 'voyage-estimation'],
  'Web apps': ['jobs', 'deskly', 'ai-csv-importer', 'voyage-estimation'],
};
export function Explorer({ cards }: { cards: { id: string; node: ReactNode }[] }) {
  const [filter, setFilter] = useState('All');
  const visible = cards.filter((c) => filter === 'All' || groups[filter].includes(c.id));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {['All', ...Object.keys(groups)].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="sr-only" aria-live="polite">
        {visible.length} projects
      </div>
      <div className="cards" key={filter}>
        {visible.map((c) => (
          <div key={c.id}>{c.node}</div>
        ))}
      </div>
    </>
  );
}
