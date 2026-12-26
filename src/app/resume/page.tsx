import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PrintButton } from '@/components/layout/print-button';
import { profile, toolGroups } from '@/lib/data/profile';
import { experience } from '@/lib/data/experience';
import { projects } from '@/lib/data/projects';

export const metadata: Metadata = { title: 'Résumé | Rahul Kadyan' };

export default function ResumePage() {
  return (
    <article className="site-shell portfolio-inner resume-page">
      <header className="page-heading">
        <p className="site-kicker">Résumé</p>
        <h1>{profile.name}</h1>
        <p>
          {profile.role} · {profile.location}
        </p>
        <p>{profile.currentPosition}</p>
        <p>
          <a className="text-link" href={profile.phone.href}>
            {profile.phone.label}
          </a>
          {' · '}
          <a className="text-link" href={'mailto:' + profile.email}>
            {profile.email}
          </a>
        </p>
        <div className="action-row">
          <a className="text-link" href={profile.linkedin}>
            LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="text-link" href={profile.github}>
            GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="text-link" href={profile.leetcode}>
            LeetCode <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <PrintButton />
        </div>
      </header>
      <section className="resume-section">
        <h2>Experience</h2>
        {experience.map((item) => (
          <div className="resume-entry" key={item.id}>
            <h3>
              {item.role} · {item.company}
            </h3>
            <p>{item.duration}</p>
            <ul className="plain-list">
              {item.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="resume-section">
        <h2>Selected AI projects</h2>
        {projects
          .filter((p) => ['recommendation-engine', 'placement-llm'].includes(p.id))
          .map((project) => (
            <div className="resume-entry" key={project.id}>
              <h3>
                <Link href={`/projects/${project.id}`}>{project.title}</Link>
              </h3>
              <p>
                {project.shortDescription}{' '}
                <a className="text-link" href={project.githubUrl}>
                  Source code
                </a>
              </p>
            </div>
          ))}
      </section>
      <section className="resume-section">
        <h2>Technical skills</h2>
        {toolGroups.map((group) => (
          <p key={group.name}>
            <strong>{group.name}</strong> · {group.tools.join(', ')}
          </p>
        ))}
      </section>
      <section className="resume-section">
        <h2>Education</h2>
        <p>
          <strong>{profile.education}</strong>
        </p>
        <p>
          {profile.degree} · {profile.educationPeriod}
        </p>
      </section>
    </article>
  );
}
