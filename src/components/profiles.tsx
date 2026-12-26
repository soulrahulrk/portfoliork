import { ArrowUpRight, CodeXml, GitFork, BriefcaseBusiness } from 'lucide-react';
import { profile } from '@/lib/data/profile';
import AnimatedContent from '@/components/ui/animated-content';
export function SocialLinks() {
  return (
    <div className="social">
      {(
        [
          ['GitHub', profile.github, GitFork],
          ['LinkedIn', profile.linkedin, BriefcaseBusiness],
          ['LeetCode', profile.leetcode, CodeXml],
        ] as const
      ).map(([name, href, Icon]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer">
          <Icon size={16} />
          {name}
          <ArrowUpRight size={13} />
        </a>
      ))}
    </div>
  );
}
export function Profiles() {
  return (
    <AnimatedContent distance={30} duration={0.65} stagger={0.1} className="shell block profiles">
      <article>
        <div className="section-head">
          <h2>LeetCode</h2>
          <a href={profile.leetcode} target="_blank" rel="noopener noreferrer">
            View profile ↗
          </a>
        </div>
        <div className="mono">Activity snapshot</div>
        <div className="score">
          <strong>1,225</strong> problems solved
        </div>
        <div className="difficulty">
          {[360, 627, 238].map((n) => (
            <span key={n} style={{ flex: n }} />
          ))}
        </div>
        <div className="legend">
          <span>360 easy</span>
          <span>627 medium</span>
          <span>238 hard</span>
        </div>
        <p>308 active days · 80-day longest streak</p>
        <a
          className="text-link"
          href="/previews/leetcode-journey.png"
          target="_blank"
          rel="noopener noreferrer"
        >
          See activity calendar ↗
        </a>
      </article>
      <article>
        <div className="section-head">
          <h2>LinkedIn</h2>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            View profile ↗
          </a>
        </div>
        <div className="mono">{profile.location}</div>
        <h3>{profile.name}</h3>
        <p>{profile.currentPosition}</p>
        <p>
          {profile.degree}
          <br />
          {profile.education} · {profile.educationPeriod}
        </p>
        <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          Connect on LinkedIn ↗
        </a>
      </article>
    </AnimatedContent>
  );
}
