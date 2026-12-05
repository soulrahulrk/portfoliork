import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data/profile";

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="site-shell footer-inner">
        <span>{profile.name} <span className="footer-location">· {profile.location}</span></span>
        <div className="footer-links">
          {([["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["LeetCode", profile.leetcode]] as const).map(([label, href]) => (
            <a key={label} href={href}>{label} <ArrowUpRight size={14} aria-hidden="true" /></a>
          ))}
        </div>
      </div>
    </footer>
  );
}
