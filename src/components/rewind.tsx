'use client';
import { useState } from 'react';
import { Flame, Award, CodeXml } from 'lucide-react';

export function Rewind() {
  const [annual, setAnnual] = useState(true);
  return (
    <>
      <div className="switch" role="group" aria-label="LeetCode activity period">
        <button aria-pressed={annual} onClick={() => setAnnual(true)}>
          2026 Rewind
        </button>
        <button aria-pressed={!annual} onClick={() => setAnnual(false)}>
          Profile snapshot
        </button>
      </div>
      <div aria-live="polite">
        {annual ? (
          <div className="arcade">
            <div className="totals">
              <div>
                Accepted<strong>1,132</strong>
              </div>
              <div>
                Submissions<strong>2,567</strong>
              </div>
            </div>
            {['Easy', 'Medium', 'Hard'].map((level, i) => {
              const count = [299, 510, 192][i];
              return (
                <div className="segments" key={level}>
                  {level}
                  <div>
                    <span style={{ width: (count / 510) * 100 + '%' }} />
                  </div>
                  {count}
                </div>
              );
            })}
            <div className="rewards">
              <span>
                <Flame size={15} />
                Streak 242
              </span>
              <span>
                <Award size={15} />
                12 badges
              </span>
              <span>
                <CodeXml size={15} />
                Python3
              </span>
            </div>
          </div>
        ) : (
          <div>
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
          </div>
        )}
      </div>
    </>
  );
}
