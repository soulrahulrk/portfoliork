import type { Metadata } from 'next';
import './globals.css';
import './interactions.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const title = 'Rahul Kadyan | AI Engineer';
const description =
  'Portfolio of Rahul Kadyan, an AI engineer building LLM applications, recommendation systems, and predictive models.';

export const metadata: Metadata = {
  metadataBase: new URL('https://portfoliork-gamma.vercel.app'),
  title,
  description,
  icons: { icon: { url: '/mark.svg', type: 'image/svg+xml' } },
  openGraph: {
    title,
    description,
    url: '/',
    type: 'website',
    images: [{ url: '/images/rahul.png', alt: 'Rahul Kadyan, AI Engineer' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/rahul.png'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang="en" className="h-full antialiased">
      <body className="rk min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div aria-hidden="true" className="progress" />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
