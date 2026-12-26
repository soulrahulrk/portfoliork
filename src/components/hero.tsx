'use client';
import { useEffect, useRef } from 'react';
import { ArrowDown, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SocialLinks } from './profiles';
import { profile } from '@/lib/data/profile';

// Render a rippled spherical grid once. Pointer movement only moves the composite.
function Field() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { sin, cos, PI } = Math;
    ctx.clearRect(0, 0, 1400, 1200);
    let seed = 113;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 1900; i++) {
      const x = random() * 1400,
        y = random() * 1200;
      const opacity = Math.max(0, 1 - Math.hypot(x - 700, y - 600) / 600);
      ctx.fillStyle = 'rgba(172,180,255,' + opacity * random() + ')';
      ctx.fillRect(x, y, 2, 2);
    }
    for (let i = 0; i <= 155; i++) {
      const v = PI * (i / 155 - 0.5);
      for (let j = 0; j < 335 * cos(v); j++) {
        const u = (2 * PI * j) / Math.ceil(335 * cos(v));
        const r =
          455 +
          54 * sin(3 * u + 5 * v) * cos(v) +
          32 * cos(5 * u - 4 * v) * cos(v) +
          18 * sin(8 * v + u);
        const x = r * cos(v) * cos(u),
          y = r * sin(v),
          z = r * cos(v) * sin(u);
        const py = y * 0.92 - z * 0.39;
        const X = 700 + x * 0.88 + py * 0.475,
          Y = 600 + py * 0.88 - x * 0.475;
        const front = (z * 0.92 + y * 0.39) / 500;
        const t = Math.max(0, Math.min(1, (X - 190) / 1030));
        const glow = 0.65 + 0.35 * cos(11 * v - 2 * u);
        const size = (1.1 + glow * 1.25 + random() * 0.9) * (front > 0 ? 1 : 0.73);
        const alpha = (front > 0 ? 0.73 : 0.31) * glow + 0.11;
        ctx.fillStyle =
          'rgba(' +
          Math.round(45 + 200 * t) +
          ',' +
          Math.round(164 - 91 * sin(t * PI)) +
          ',255,' +
          alpha +
          ')';
        ctx.beginPath();
        ctx.arc(X, Y, size, 0, 2 * PI);
        ctx.fill();
      }
    }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    function move(e: PointerEvent) {
      if (!canvas || reduce.matches || e.pointerType !== 'mouse') return;
      canvas.style.transform =
        'translate(' +
        (e.clientX / innerWidth - 0.5) * 22 +
        'px,' +
        (e.clientY / innerHeight - 0.5) * 18 +
        'px)';
    }
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <div className="field" aria-hidden="true">
      <canvas width="1400" height="1200" ref={ref} />
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero shell">
      <div className="bio">
        <div className="location">
          <MapPin size={15} /> {profile.location}
        </div>
        <h1>
          Rahul Kadyan
          <br />
          <span>AI Engineer</span>
        </h1>
        <p>
          I build AI agents, semantic search systems and Python APIs. Currently working on research
          automation at CivicMinds.
        </p>
        <div className="actions">
          <Button asChild>
            <a href="#work">
              View projects <ArrowDown size={17} />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={'mailto:' + profile.email}>
              <Mail size={17} />
              Get in touch
            </a>
          </Button>
        </div>
        <SocialLinks />
      </div>
      <Field />
    </section>
  );
}
