import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { default: `${site.name} theme documentation and support`, template: `%s | ${site.name}` },
  description: `Documentation and support for the ${site.name} Shopify theme.`
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap site-header__inner">
            <Link href="/" className="brand">
              {site.name}
            </Link>
            <nav aria-label="Main">
              <Link href="/docs/getting-started">Documentation</Link>
              <Link href="/docs/changelog">Changelog</Link>
              <Link href="/support" className="nav-button">
                Support
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <p>
              {site.name} theme v{site.version}. We reply to support requests within {site.replyHours}.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
