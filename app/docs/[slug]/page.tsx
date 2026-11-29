import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getDoc, listDocs } from '@/lib/docs';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  return { title: doc ? doc.title : 'Not found' };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();
  const docs = listDocs();
  const index = docs.findIndex((d) => d.slug === slug);
  const prev = docs[index - 1];
  const next = docs[index + 1];

  return (
    <div className="wrap docs">
      <aside className="docs__nav">
        <nav aria-label="Documentation">
          <ul>
            {docs.map((d) => (
              <li key={d.slug}>
                <Link href={`/docs/${d.slug}`} aria-current={d.slug === slug ? 'page' : undefined}>
                  {d.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <article className="docs__body">
        <h1>{doc.title}</h1>
        <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <nav className="pager" aria-label="Pages">
          {prev ? <Link href={`/docs/${prev.slug}`}>&larr; {prev.title}</Link> : <span />}
          {next ? <Link href={`/docs/${next.slug}`}>{next.title} &rarr;</Link> : <span />}
        </nav>
        <p className="help">
          Still stuck? <Link href="/support">Contact support</Link>.
        </p>
      </article>
    </div>
  );
}
