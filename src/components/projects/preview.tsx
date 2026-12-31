'use client';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useState } from 'react';
import { CardContainer } from '@/components/ui/3d-card';

type Slide = { image?: string; caption: string; prompt?: string; items?: string[] };
const slides: Record<string, Slide[]> = {
  deskly: [
    {
      image: 'dashboard-dark',
      caption: 'Deskly dashboard · Ticket volume, status and response times',
    },
    { image: 'ticket-detail', caption: 'Ticket queue · Priority, status and assignment' },
    { image: 'analytics', caption: 'Analytics · Track team performance over time' },
  ],
  'qwen3-fine-tuning': [
    {
      image: 'training_screenshot',
      caption: 'Qwen3 · Training log and saved adapter check, rendered from notebook output',
    },
  ],
  'ai-csv-importer': [
    {
      image: '07-results-dark-mode',
      caption: 'Import report · Three rows imported, one skipped using the mock provider',
    },
    { image: '02-upload-dark-mode', caption: 'Upload · Select a CSV file' },
    { image: '03-csv-preview', caption: 'Preview · Review the source rows before extraction' },
  ],
  'ipl-prediction': [
    {
      image: 'figure_4_2_model_comparison',
      caption: 'Evaluation report · Comparing score error and win prediction loss',
    },
    {
      image: 'figure_5_5_win_calibration',
      caption: 'Calibration · Predicted probabilities versus actual outcomes',
    },
  ],
  'voyage-estimation': [
    {
      image: 'voyage',
      caption: 'Voyage planner · Input screen captured from the project frontend',
    },
  ],
  'recommendation-engine': [
    {
      prompt: 'Python, SQL and JavaScript · 60 min',
      items: ['Python', 'JavaScript', 'SQL'],
      caption: 'Saved query · First three recommendations for a mid-level developer',
    },
    {
      prompt: 'Analyst screening · 45 min',
      items: ['Verify General Ability Screen', 'Graduate 8.0', 'Technology Professional 8.0'],
      caption: 'Saved query · First three recommendations for an analyst',
    },
  ],
  'jack-rag-assistant': [
    {
      prompt: 'What are some movies like Interstellar?',
      items: ['Gravity (2013)', 'Arrival (2016)', 'The Martian (2015)'],
      caption: 'README example · Recommendations from the documented conversation',
    },
    {
      prompt: 'How Jack retrieves context',
      items: [
        'Embed the question in 384 dimensions',
        'Retrieve five FAISS matches',
        'Check similarity before generating a reply',
      ],
      caption: 'Retrieval steps from the project documentation',
    },
  ],
  'placement-llm': [
    {
      prompt: 'Full Stack Developer',
      items: ['Minimum CGPA 8.3', 'No active backlogs', 'DSA and Python required'],
      caption: 'Sample job C001 · Eligibility rules from jobs.json',
    },
    {
      prompt: 'Candidate score weights',
      items: ['48% · Academic performance', '36% · Skills', '16% · Communication'],
      caption: 'Sample job C001 · Weighting policy from jobs.json',
    },
  ],
};
function Artifact({ slide, large = false }: { slide: Slide; large?: boolean }) {
  if (slide.image)
    return (
      <Image
        src={'/previews/' + slide.image + '.png'}
        alt={slide.caption}
        width={1440}
        height={960}
        unoptimized
      />
    );
  return (
    <div className="sample">
      <div className="mono">{large ? 'Repository example' : 'Sample output'}</div>
      <strong>{slide.prompt}</strong>
      {slide.items?.map((line, i) => (
        <div key={line}>
          <span>0{i + 1}</span>
          {line}
        </div>
      ))}
    </div>
  );
}
export function Preview({
  id,
  title,
  url,
  inline = false,
}: {
  id: string;
  title: string;
  url: string;
  inline?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const originals = slides[id];
  const live = ['radar', 'jobs'].includes(id);
  if (!originals && !live) return null;
  const hostedTool = ['deskly', 'ai-csv-importer', 'ipl-prediction'].includes(id);
  const list: Slide[] = live
    ? [{ image: 'live-' + id, caption: title + ' · Live workflow with example input' }]
    : [
        {
          image: 'demo-' + id,
          caption:
            title +
            (hostedTool || id === 'recommendation-engine' || id === 'voyage-estimation'
              ? ' · Live app'
              : ' · Browser demo'),
        },
        ...originals,
      ];
  const current = list[index];
  function step(delta: number) {
    setIndex((n) => (n + delta + list.length) % list.length);
  }
  const originalPath = {
    'recommendation-engine': '/blob/HEAD/rahul_kadyan.csv',
    'placement-llm': '/blob/HEAD/jobs.json',
    'jack-rag-assistant': '#readme',
  }[id];
  const source =
    live || (hostedTool && index === 0)
      ? 'https://github.com/soulrahulrk/rahul-live-tools'
      : url + (index === 0 ? '/tree/main/browser-demo' : (originalPath ?? ''));
  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) setIndex(0);
      }}
    >
      {inline ? (
        <Dialog.Trigger className="button outline-button inline-flex rounded-full items-center gap-2 px-5 py-3">
          <Expand size={16} />
          Open preview
        </Dialog.Trigger>
      ) : (
        <CardContainer className="w-full" containerClassName="py-0">
          <Dialog.Trigger className={'preview-cover ' + id} aria-label={'Preview ' + title}>
            <Artifact slide={list[0]} />
            <span className="expand">
              <Expand size={14} /> Preview
            </span>
          </Dialog.Trigger>
        </CardContainer>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <Dialog.Content
          className="gallery"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') step(1);
            if (e.key === 'ArrowLeft') step(-1);
          }}
        >
          <div className="gallery-top">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close aria-label="Close preview">
              <X />
            </Dialog.Close>
          </div>
          <div className="stage" key={index}>
            <Artifact slide={current} large />
          </div>
          <Dialog.Description aria-live="polite">{current.caption}</Dialog.Description>
          <div className="gallery-bottom">
            <a className="text-link" href={source} target="_blank" rel="noopener noreferrer">
              View source <ArrowUpRight size={16} />
            </a>
            {list.length > 1 && (
              <div className="controls">
                <button onClick={() => step(-1)} aria-label="Previous preview">
                  <ChevronLeft />
                </button>
                {index + 1} / {list.length}
                <button onClick={() => step(1)} aria-label="Next preview">
                  <ChevronRight />
                </button>
              </div>
            )}
            {current.image && (
              <a
                href={'/previews/' + current.image + '.png'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Full size ↗
              </a>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
