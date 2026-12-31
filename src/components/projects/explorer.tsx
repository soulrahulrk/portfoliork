'use client';
import { Search, X } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
const groups: Record<string, string[]> = {
  'AI & retrieval': [
    'radar',
    'qwen3-fine-tuning',
    'recommendation-engine',
    'jack-rag-assistant',
    'ai-csv-importer',
  ],
  'Prediction & decisions': ['ipl-prediction', 'placement-llm', 'voyage-estimation'],
  'Web apps': ['jobs', 'deskly', 'ai-csv-importer', 'voyage-estimation'],
};
type Entry = { id: string; node: ReactNode; search: string; live: boolean };
export function Explorer({ cards }: { cards: Entry[] }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/);
  const visible = cards.filter((c) => {
    const included =
      filter === 'All' ||
      (filter === 'Live apps'
        ? c.live
        : filter === 'Browser demos'
          ? !c.live
          : groups[filter].includes(c.id));
    return included && words.every((word) => c.search.includes(word));
  });
  function reset() {
    setQuery('');
    setFilter('All');
  }
  return (
    <>
      <div className="project-search">
        <div className="search-field">
          <Search size={19} aria-hidden="true" />
          <input
            aria-label="Search projects"
            placeholder="Search by project or skill"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => setQuery('')}>
              <X size={18} />
            </button>
          )}
        </div>
        <span aria-live="polite">
          {visible.length} of {cards.length} projects
        </span>
      </div>
      <div className="filters" role="group" aria-label="Filter projects">
        {['All', ...Object.keys(groups), 'Live apps', 'Browser demos'].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      {!visible.length && (
        <section className="no-projects">
          <h2>No matching projects</h2>
          <button className="text-link" onClick={reset}>
            Clear search and filters
          </button>
        </section>
      )}
      <div className="cards" key={filter}>
        {visible.map((c) => (
          <div key={c.id}>{c.node}</div>
        ))}
      </div>
    </>
  );
}
