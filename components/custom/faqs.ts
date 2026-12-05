// The canonical site FAQ set (approved by Rashad 2026-12-05; source of
// truth: site-faq-draft-2026-12-05.md in the personal-brand goal files).
// One set of words everywhere — /services, /book, and the industry
// pages all draw from here, so the site answers the same way in
// every place. Edit here and every page updates.

export type FaqItem = { q: string; a: string };

export const SKEPTIC_FAQS: FaqItem[] = [
  {
    q: "Who have you done this for — and can I see it?",
    a: "A decade-plus building apps and web systems for a large academic medical system, plus shipped work of my own you can touch today: PrepRally in the App Store and the Boss Man live demo. My small-practice work is shown as labeled concept sites, so you can see exactly what yours would look like before you pay for anything.",
  },
  {
    q: "Are you a team, or one person?",
    a: "You deal with me. I'm Rashad Salaam, and I'm the person on every call and behind every decision. A small team assists me on projects, so the work moves at a proper pace — but you will always be able to reach me directly, and nothing gets handed off and lost.",
  },
  {
    q: "Do you have other clients?",
    a: "Yes, a small number at a time, on purpose. The team keeps each project moving, and I only take on what we can do properly.",
  },
  {
    q: "What exactly do I get, and when does each piece arrive?",
    a: "Work is staged, and every stage ends in something you can see: the assessment first, then a draft you approve, then the live site. You never pay for a stage you haven't seen the end of.",
  },
  {
    q: "What does “corporate-grade” actually mean?",
    a: "The standards a hospital requires: the site is tested before it ships, your data is handled carefully, and the work holds up under real use. The same discipline, at a small-practice price.",
  },
  {
    q: "What does a website like this cost?",
    a: "A one-page site starts at $1,200. A standard practice site starts at $2,700. You pay in thirds — to start, at draft approval, and before launch — and no work begins until the first third clears.",
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    q: "What happens on the free discovery call?",
    a: "Thirty minutes, free. Before we talk, I run a Web Presence Assessment on your practice, so the call starts with findings. You leave with a plan and one clear first step, whether we work together or not.",
  },
  {
    q: "What is the Web Presence Assessment?",
    a: "One report that shows your practice the way your next customer sees it — on Google and in AI answers — and what that view is worth. You learn where you stand, which gaps are costing you work, and what to fix first. The quick check is free; the full assessment comes with the discovery call.",
  },
  {
    q: "How long does a website take?",
    a: "A one-page site: about two weeks. A standard practice site: three to five. The clock starts when your first payment clears and your content is in.",
  },
  {
    q: "Do you write the content, or do I?",
    a: "You know your practice; I shape the words. I draft from what you give me, you approve every line, and nothing goes live in a voice that isn't yours.",
  },
  {
    q: "What do you need from me?",
    a: "Less than you'd think: your logo if you have one, the facts about your practice, and one person who can answer questions. I handle the rest.",
  },
  {
    q: "What happens after launch — am I on my own?",
    a: "No. Care plans start at $249 a month: updates, checks, and someone watching how you show up on Google and in AI answers. Or take the keys and drive it yourself — the site is yours either way.",
  },
  {
    q: "How do payments work?",
    a: "In thirds: to start, at draft approval, before launch. The start payment is credited to your total and is non-refundable once its stage has begun. Tools and subscriptions are billed to you directly, in your name — you own everything.",
  },
  {
    q: "Do you work with people outside Philadelphia?",
    a: "Yes. I'm based in Voorhees and meet in person across the Philadelphia area and South Jersey. The work itself is done remotely, so practices outside the area are welcome too.",
  },
  {
    q: "I already have a website. Can you just fix it?",
    a: "Often, yes. A rebuild starts at $2,400, and sometimes the right answer is smaller — the assessment tells us which before you spend anything.",
  },
  {
    q: "What is AEO, and why does AI search matter?",
    a: "When a customer asks ChatGPT or Google's AI for a dentist, it names two or three businesses. AEO is the work that gets yours named: complete profiles, reviews on a rhythm, consistent information everywhere, answers written so the AI can quote them. 45% of people already ask an AI tool for local recommendations.",
  },
];

export const ALL_FAQS: FaqItem[] = [...SKEPTIC_FAQS, ...SERVICE_FAQS];

// /book: the skeptic six, plus the discovery call (SERVICE_FAQS[0]) and
// payments (SERVICE_FAQS[6]).
export const BOOK_FAQS: FaqItem[] = [
  ...SKEPTIC_FAQS,
  SERVICE_FAQS[0],
  SERVICE_FAQS[6],
];

// Industry pages share five, then add their own.
export const INDUSTRY_FAQ_CORE: FaqItem[] = [
  SKEPTIC_FAQS[5], // cost
  SERVICE_FAQS[2], // timeline
  SERVICE_FAQS[4], // what do you need from me
  SERVICE_FAQS[8], // already have a website
  SERVICE_FAQS[9], // AEO
];

export const DENTIST_FAQ: FaqItem = {
  q: "Will the site work with my booking system?",
  a: "Yes. Your existing booking gets wired in, so patients book the way they already do — the site just makes it one tap instead of a phone call.",
};

export const MEDSPA_FAQ: FaqItem = {
  q: "Will it feel like our spa, not a template?",
  a: "Yes. The design is built around your brand, your photos, and your treatments. Booking should feel as good as the treatment.",
};

export const ATTORNEY_FAQ: FaqItem = {
  q: "Who approves the words on the site?",
  a: "You do, line by line. I draft, you review, and nothing is published without your sign-off.",
};

export const THERAPIST_FAQ: FaqItem = {
  q: "Clients find me on directories — why do I need my own site?",
  a: "A directory rents you your clients, and the listing disappears when you stop paying. Your site is your home on the web: your words, your fees, your way of working, there whether the directory is or not.",
};

export const CHIROPRACTOR_FAQ: FaqItem = {
  q: "Can patients book from their phone, at night?",
  a: "Yes. New patients book when it hurts, not during office hours. The site takes the booking at 9pm the same as 9am.",
};
