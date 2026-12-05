"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/lib/data/profile";

const nav = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Résumé" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  return (
    <header className="portfolio-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById(menuId + "-toggle")?.focus();
      }
    }}>
      <div className="site-shell nav-shell">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">RK</span>
          {profile.name}
        </Link>
        <button type="button" className="nav-toggle" id={menuId + "-toggle"} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)}>
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <nav id={menuId} className="portfolio-nav" aria-label="Main navigation" data-open={open}>
          {nav.map(({ href, label }) => {
            const current = pathname === href || pathname.startsWith(href + "/");
            return <Link key={href} href={href} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>;
          })}
          <Link href="/#contact" className="nav-contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  );
}
