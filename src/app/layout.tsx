import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const title = "Rahul Kadyan | AI Developer";
const description = "Portfolio of Rahul Kadyan, an AI developer building LLM applications, recommendation systems, and predictive models.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfoliork-gamma.vercel.app"),
  title,
  description,
  icons: { icon: { url: "/mark.svg", type: "image/svg+xml" } },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [{ url: "/images/signal-work.webp", alt: "Glowing amber threads twisting into a single signal" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/signal-work.webp"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
