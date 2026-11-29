'use client';

import { useState } from 'react';

const MAX_MB = 4;

export default function SupportForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const file = data.get('attachment');
    if (file instanceof File && file.size > MAX_MB * 1024 * 1024) {
      setStatus('error');
      setMessage(`The file is larger than ${MAX_MB} MB. Please send a smaller file or a link.`);
      return;
    }

    setStatus('sending');
    setMessage('');
    try {
      const response = await fetch('/api/support', { method: 'POST', body: data });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Something went wrong. Please try again.');
      setStatus('done');
      form.reset();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'done') {
    return (
      <div className="notice notice--success" role="status">
        <strong>Thank you.</strong> We received your request and sent you a confirmation email. We reply within two
        business days.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <label>
        Your name
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label>
        Email address
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Store URL
        <input name="store" type="text" required placeholder="your-store.myshopify.com" />
      </label>
      <label>
        Subject
        <input name="subject" type="text" placeholder="Short summary of the problem" />
      </label>
      <label>
        Theme version
        <input name="version" type="text" placeholder="1.0.0" />
      </label>
      <label>
        Describe the problem
        <textarea name="problem" required rows={6} placeholder="What did you expect and what happened?" />
      </label>
      <label>
        Screenshot (optional, up to {MAX_MB} MB)
        <input name="attachment" type="file" accept="image/*,video/mp4,video/webm,application/pdf" />
      </label>

      {/* Honeypot field: real people never fill this in. */}
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === 'error' && (
        <div className="notice notice--error" role="alert">
          {message}
        </div>
      )}

      <button type="submit" className="button" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send request'}
      </button>
    </form>
  );
}
