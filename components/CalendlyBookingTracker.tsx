'use client';

import { useEffect, useRef } from 'react';

// Fires the GA4 key event `paid_consult_booked` when Calendly confirms a
// booking inside the /book embed. Calendly posts a message to the parent
// window with event name `calendly.event_scheduled` on a completed booking.
// The portfolio loads GA4 via direct gtag (see components/GoogleAnalytics),
// so no GTM tag is needed for this event.
export default function CalendlyBookingTracker() {
  const fired = useRef(false);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (e.origin !== 'https://calendly.com') return;
      const data = e.data as { event?: string } | null;
      if (!data || data.event !== 'calendly.event_scheduled') return;
      if (fired.current) return;
      fired.current = true;
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'paid_consult_booked', {
          source: 'calendly_advisory_hour',
          value: 99,
          currency: 'USD',
        });
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return null;
}
