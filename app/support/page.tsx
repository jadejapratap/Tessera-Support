import type { Metadata } from 'next';
import Link from 'next/link';
import SupportForm from '@/components/SupportForm';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Support' };

export default function SupportPage() {
  return (
    <div className="wrap support">
      <div className="support__info">
        <h1>Support</h1>
        <p>
          Need help with {site.name}? We answer theme questions and fix theme bugs. Please read the{' '}
          <Link href="/docs/getting-started">documentation</Link> first, most questions are answered there.
        </p>

        <h2>What to expect</h2>
        <ul>
          <li>
            We reply to every request within <strong>{site.replyHours}</strong>.
          </li>
          <li>Bugs that break your store are fixed as soon as we can. Critical bugs are fixed immediately.</li>
        </ul>

        <h2>What support covers</h2>
        <p>
          <strong>Included:</strong> questions about how to use the theme and its settings, and bugs in the theme
          itself.
        </p>
        <p>
          <strong>Not included:</strong> custom design or code changes, app integrations and help with Shopify features
          that are not part of the theme. These may be offered separately.
        </p>
        <p className="muted">Before you edit code, duplicate your theme so you can go back.</p>
      </div>

      <div className="support__form">
        <h2>Send a support request</h2>
        <SupportForm />
      </div>
    </div>
  );
}
