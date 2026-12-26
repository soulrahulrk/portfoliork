import { profile } from '@/lib/data/profile';
export function Footer() {
  return (
    <footer className="shell block">
      <div className="mono">Contact</div>
      <a className="contact-title" href={'mailto:' + profile.email}>
        {profile.email} ↗
      </a>
      <div className="action-row">
        <a href={profile.github}>GitHub ↗</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
        <a href={profile.leetcode}>LeetCode ↗</a>
        <a href="#main-content">Back to top ↑</a>
      </div>
    </footer>
  );
}
