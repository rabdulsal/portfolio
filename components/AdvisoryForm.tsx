'use client';

import { useState } from 'react';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

// Paid 30-minute advisory session ($29.99). Flow for now: the short
// form states the problem and is stored through the site's existing
// /api/submit-form route; Rashad replies with the payment link and
// the scheduling link, and the slot is confirmed when payment lands.
// When a self-serve payment link exists, it replaces the reply step
// and this form becomes the problem statement on the booking itself.
const labelClass =
  'font-mono text-[11px] tracking-widest uppercase text-muted-foreground';
const inputClass =
  'mt-2 w-full rounded-none border border-foreground/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-orange focus:outline-none';

export default function AdvisoryForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    problem: '',
  });

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError('');
    const message = [
      'ADVISORY SESSION REQUEST ($29.99, 30 minutes)',
      `Business: ${form.business || '(not given)'}`,
      '',
      'The problem:',
      form.problem || '(not stated)',
    ].join('\n');
    try {
      const res = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message }),
      });
      if (!res.ok) throw new Error('submit failed');
      setSent(true);
    } catch {
      setError(
        'Something went wrong sending that. Please try again in a moment.'
      );
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="mt-6">
        <h3 style={serif} className="text-xl font-semibold">
          Received. Watch your inbox.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Your payment link and scheduling link are on the way. Your slot
          is confirmed when payment lands. After the call, your written
          recap follows by email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="af-name" className={labelClass}>
            Your name
          </label>
          <input
            id="af-name"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className={inputClass}
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="af-email" className={labelClass}>
            Email
          </label>
          <input
            id="af-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={inputClass}
            placeholder="jane@yourbusiness.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="af-business" className={labelClass}>
          Business name (optional)
        </label>
        <input
          id="af-business"
          value={form.business}
          onChange={(e) => update('business', e.target.value)}
          className={inputClass}
          placeholder="Smith Consulting"
        />
      </div>
      <div>
        <label htmlFor="af-problem" className={labelClass}>
          The one problem
        </label>
        <textarea
          id="af-problem"
          rows={4}
          required
          value={form.problem}
          onChange={(e) => update('problem', e.target.value)}
          className={inputClass}
          placeholder="One problem, in your own words. The clock starts working, not warming up."
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-2 rounded-none bg-orange px-6 py-3 font-mono text-xs tracking-widest uppercase text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {sending ? 'Sending...' : 'Request my 30 minutes →'}
      </button>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </form>
  );
}
