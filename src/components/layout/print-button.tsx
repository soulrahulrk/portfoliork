"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return <button type="button" className="portfolio-button primary-button print-control" onClick={() => window.print()}>Print or save as PDF <Printer size={17} aria-hidden="true" /></button>;
}
