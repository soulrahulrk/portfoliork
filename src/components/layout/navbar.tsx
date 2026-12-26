import Link from 'next/link';
import { ArrowUpRight, Asterisk } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <header className="shell top">
      <Link className="brand" aria-label="Rahul Kadyan home" href="/">
        <Asterisk size={38} strokeWidth={3.6} />
        RK
      </Link>
      <nav>
        <Link href="/projects">Projects</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/skills">Skills</Link>
        <a href="https://github.com/soulrahulrk">
          GitHub <ArrowUpRight size={15} />
        </a>
      </nav>
      <Button asChild variant="outline" size="sm">
        <Link href="/resume">
          Résumé <ArrowUpRight size={16} />
        </Link>
      </Button>
    </header>
  );
}
