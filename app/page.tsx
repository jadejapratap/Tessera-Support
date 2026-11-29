import Link from 'next/link';
import { site } from '@/lib/site';
import { listDocs } from '@/lib/docs';

export default function Home() {
  const docs = listDocs().filter((d) => d.slug !== 'changelog');
  return (
    <div className="wrap">
      <section className="hero">
        <h1>{site.name} documentation and support</h1>
        <p>{site.tagline} Learn how to set it up, or get help from us.</p>
        <div className="actions">
          <Link className="button" href="/docs/getting-started">
            Read the documentation
          </Link>
          <Link className="button button--secondary" href="/support">
            Contact support
          </Link>
        </div>
      </section>

      <section>
        <h2>Guides</h2>
        <ul className="cards">
          {docs.map((doc) => (
            <li key={doc.slug}>
              <Link href={`/docs/${doc.slug}`} className="card">
                <span className="card__title">{doc.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
