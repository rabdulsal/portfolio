'use client';

import { useState } from 'react';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

// Free 30-minute discovery call (Calendly Catch-up Call event).
// Flow: a short form about the practice, stored through the site's
// existing /api/submit-form route, then the calendar opens so the
// visitor can pick a time. No charge at any point.
const DISCOVERY_URL = 'https://calendly.com/rashadsalaam/catch-up-call';

const PRACTICE_TYPES = [
  'Dental practice',
  'Med spa',
  'Law practice',
  'Therapy practice',
  'Other small business',
];

const labelClass =
  'font-mono text-[11px] tracking-widest uppercase text-muted-foreground';
const inputClass =
  'mt-2 w-full rounded-none border border-foreground/15 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-orange focus:outline-none';

export default function DiscoveryForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    practice: '',
    type: PRACTICE_TYPES[0],
    website: '',
    phone: '',
    message: '',
  });

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError('');
    const message = [
      `Practice: ${form.practice || '(not given)'} (${form.type})`,
      `Website: ${form.website || '(none)'}`,
      `Phone: ${form.phone || '(not given)'}`,
      '',
      form.message || 'No message provided',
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
          Thank you. Now pick a time.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thirty minutes, on Google Meet. Before we meet, I will run your
          free Web Presence Assessment, so we start with how your business
          shows up on Google and in AI answers.
        </p>
        <div className="mt-5 overflow-hidden rounded-none border border-foreground/10">
          <iframe
            src={DISCOVERY_URL}
            title="Book a free discovery call"
            className="h-[640px] w-full"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="df-name" className={labelClass}>
            Your name
          </label>
          <input
            id="df-name"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className={inputClass}
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="df-email" className={labelClass}>
            Email
          </label>
          <input
            id="df-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={inputClass}
            placeholder="jane@yourpractice.com"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="df-practice" className={labelClass}>
            Practice or business name
          </label>
          <input
            id="df-practice"
            required
            value={form.practice}
            onChange={(e) => update('practice', e.target.value)}
            className={inputClass}
            placeholder="Smith Dental"
          />
        </div>
        <div>
          <label htmlFor="df-type" className={labelClass}>
            Type of practice
          </label>
          <select
            id="df-type"
            value={form.type}
            onChange={(e) => update('type', e.target.value)}
            className={inputClass}
          >
            {PRACTICE_TYPES.map((t) => (
              <option key={t} value={t} className="text-black">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="df-website" className={labelClass}>
            Website (optional)
          </label>
          <input
            id="df-website"
            value={form.website}
            onChange={(e) => update('website', e.target.value)}
            className={inputClass}
            placeholder="No website? Leave it blank"
          />
        </div>
        <div>
          <label htmlFor="df-phone" className={labelClass}>
            Phone (optional)
          </label>
          <input
            id="df-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className={inputClass}
            placeholder="(215) 555-0100"
          />
        </div>
      </div>
      <div>
        <label htmlFor="df-message" className={labelClass}>
          What takes up too much of your day?
        </label>
        <textarea
          id="df-message"
          rows={4}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          className={inputClass}
          placeholder="Scheduling, chasing payments, follow-ups, the inbox..."
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-2 rounded-none bg-orange px-6 py-3 font-mono text-xs tracking-widest uppercase text-white transition hover:opacity-90 disabled:opacity-50"
      >
        {sending ? 'Sending...' : 'Continue to booking →'}
      </button>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </form>
  );
}
