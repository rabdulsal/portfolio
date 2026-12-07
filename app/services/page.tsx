import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import BlogShell from "@/components/custom/BlogShell";
import AeoDemo from "@/components/custom/AeoDemo";
import GuideSignupForm from "@/components/custom/GuideSignupForm";
import FaqAccordion from "@/components/custom/FaqAccordion";
import { ALL_FAQS } from "@/components/custom/faqs";
import { WavesBackdrop, Panel, Card } from "@/components/custom/surfaces";
import { Reveal, CountUp, ParallaxImage } from "@/components/custom/PresenceFx";

// Specimen A house style (decided 2026-12-05): Playfair Display headlines,
// sharp square buttons, eyebrows as rule + numeral + tracked caps.
// Never pill-shaped.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: playfair.style.fontFamily };

export const metadata: Metadata = {
  title: "Services — Web, Search, and AI Answers | Rashad Salaam",
  description:
    "Your website, your Google standing, and your AI answers are one job now. The Web Presence Assessment checks all three.",
};

function Eyebrow({ index, children }: { index?: string; children: string }) {
  return (
    <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-orange uppercase">
      <span aria-hidden="true" className="inline-block h-px w-8 bg-orange" />
      {index && <span>{index}</span>}
      <span>{children}</span>
    </p>
  );
}

// The hero triptych: the three states a customer meets the practice in.
// Fresh images, not recycled from the branch sections below.
const HERO_STATES: {
  label: string;
  image: string;
  alt: string;
  focus?: string;
}[] = [
  {
    label: "Web",
    image: "/images/presence-hero-web.jpg",
    alt: "Layered frosted-glass panels forming a website browser window, warm orange glow",
  },
  {
    label: "Search",
    image: "/images/presence-hero-search.jpg",
    alt: "A frosted-glass map with a gold location pin and teal rings",
    // The pin sits center-frame. Cropping from the left edge of the
    // photo pushes the pin toward the tile's right side, clear of the
    // Web tile that overlaps this one in the cascade.
    focus: "0% 50%",
  },
  {
    label: "AI Answers",
    image: "/images/presence-hero-ai.jpg",
    alt: "A frosted-glass speech bubble floating over layered glass panels, orange and plum edges",
  },
];

const STATS: {
  end: number;
  decimals?: number;
  suffix: string;
  label: string;
}[] = [
  {
    end: 39.4,
    decimals: 1,
    suffix: "%",
    label: "of US desktop searches now carry an AI Overview",
  },
  { end: 68, suffix: "%", label: "of searches end without a single click" },
  {
    end: 97,
    suffix: "%",
    label: "of customers read reviews before they choose",
  },
  {
    end: 45,
    suffix: "%",
    label: "now ask an AI tool for local recommendations",
  },
];

const BRANCHES: {
  id: string;
  index: string;
  eyebrow: string;
  heading: string;
  body: string;
  image: string;
  alt: string;
  tools: { name: string; line: string; href?: string; cta?: string }[];
}[] = [
  {
    id: "web",
    index: "01",
    eyebrow: "Web",
    heading: "A website that books, not a brochure.",
    body: "Fast pages, plain words, and a booking path that works in seconds. The site is where every other channel sends people. If it leaks, everything upstream leaks with it.",
    image: "/images/home-help-web.jpg",
    alt: "A practice website open on a laptop at the front desk",
    tools: [
      {
        name: "Missed Call Leak",
        line: "What unanswered calls cost you each month, in appointments.",
        href: "/tools/missed-call-leak",
        cta: "Run the calculator",
      },
      {
        name: "No-Show Cost",
        line: "What empty chairs cost you each month.",
        href: "/tools/no-show-cost",
        cta: "Run the calculator",
      },
      {
        name: "Recall & Reactivation",
        line: "What your quiet patient list is worth if you ask it back.",
        href: "/tools/recall-reactivation",
        cta: "Run the calculator",
      },
    ],
  },
  {
    id: "seo",
    index: "02",
    eyebrow: "SEO",
    heading: "Found first on Google.",
    body: "A complete profile, reviews earned on a rhythm, and the same name, address, and phone everywhere the web lists you. When the listings disagree, Google believes none of them.",
    image: "/images/home-help-search.jpg",
    alt: "A business profile and reviews on a phone screen",
    tools: [
      {
        name: "Local Standing Check",
        line: "Your reviews and rating against the three nearest competitors.",
      },
    ],
  },
  {
    id: "aeo",
    index: "03",
    eyebrow: "AEO",
    heading: "Named when customers ask AI.",
    body: "Customers ask AI and LLMs one question then go with the results. Getting named runs on a loop: profile, reviews, citations, booking. It is kept current, not done once.",
    image: "/images/presence-aeo-shoulder3.jpg",
    alt: "Two people at a front desk looking at a large monitor showing a search for the best lawyers in South Jersey, a results list on the left and a map with pins on the right",
    tools: [
      {
        name: "AI Visibility Check",
        line: "Ask a live AI what it says about your business.",
        href: "/aeo",
        cta: "Run it free",
      },
      {
        name: "When Customers Ask AI",
        line: "The free guide to getting named.",
        href: "/aeo",
        cta: "Get the guide",
      },
    ],
  },
];

export default function PresencePage() {
  return (
    <BlogShell>
      <WavesBackdrop />
      <div className="relative z-10">
        {/* ── Hero ─────────────────────────────────────────── */}
        <div className="relative overflow-hidden">
          {/* The subtle orange-gold warmth, kept from the original
              images: washes behind the hero, never a new base color. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-14 md:grid-cols-[1.05fr_0.95fr] md:pt-24 md:pb-20">
            <Reveal>
              <Eyebrow>Services · Web, Search, AI Answers</Eyebrow>
              <h1
                style={serif}
                className="mb-6 text-5xl leading-[1.05] font-bold md:text-7xl"
              >
                Found{" "}
                <em className="text-orange not-italic md:italic">everywhere</em>{" "}
                your customers look.
              </h1>
              <p className="mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Web design, search optimization, and answer engine optimization
                look like three services. To your next customer they are one
                thing: how your practice shows up. Here is how the three parts
                fit, and the one check that measures all of them.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#assessment"
                  className="rounded-none bg-primary px-6 py-3 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-opacity hover:opacity-85"
                >
                  Run the free check
                </Link>
                <Link
                  href="#web"
                  className="rounded-none border border-foreground/25 px-6 py-3 font-mono text-xs tracking-widest uppercase transition-colors hover:border-foreground"
                >
                  Services
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              {/* Overlapping cascade: the front tile sits top-left, each
                  next tile tucks down and to the right behind it, its
                  top-left corner covered by the tile in front. */}
              <div className="relative mx-auto h-[350px] max-w-md sm:h-[395px] md:mx-0 md:h-[490px]">
                {HERO_STATES.map((s, i) => (
                  <div
                    key={s.label}
                    className="absolute aspect-square w-44 overflow-hidden rounded-lg border border-foreground/10 shadow-2xl sm:w-52 md:w-64"
                    style={{
                      top: `${i * 23}%`,
                      left: `${[0, 32, 48][i]}%`,
                      zIndex: 30 - i * 10,
                      transform: `rotate(${i === 0 ? -2 : i === 1 ? 1 : 2}deg)`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.image}
                      alt={s.alt}
                      style={{ objectPosition: s.focus ?? "center" }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 bg-background/85 px-2.5 py-1.5 font-mono text-[10px] tracking-widest uppercase backdrop-blur-sm">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6">
          {/* ── Stats ──────────────────────────────────────── */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:grid-cols-4 md:py-20">
            {STATS.map((s) => (
              <Reveal key={s.label}>
                <p
                  style={serif}
                  className="text-5xl font-bold text-orange tabular-nums md:text-6xl"
                >
                  <CountUp
                    end={s.end}
                    decimals={s.decimals ?? 0}
                    suffix={s.suffix}
                  />
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-snug text-muted-foreground">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>

          {/* ── The assessment: the hub's tool ─────────────── */}
          <Reveal>
            <Card accent className="relative mb-20">
              <span aria-hidden="true" className="beam-ring" />
              <div
                id="assessment"
                className="grid scroll-mt-24 gap-10 md:grid-cols-2 md:gap-14"
              >
                <div>
                  <Eyebrow>The diagnostic</Eyebrow>
                  <h2
                    style={serif}
                    className="mb-4 text-3xl font-bold md:text-4xl"
                  >
                    One check. Three metrics.
                  </h2>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    One report that shows your practice the way your next
                    customer sees it, and what that view is worth. You learn
                    where you stand, which gaps are costing you work, and what
                    to fix first.
                  </p>
                  <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
                    The quick check on the right takes thirty seconds and asks
                    nothing of you. The full assessment comes with a free
                    30-minute discovery call, so the conversation starts from
                    what we found, not from a pitch.
                  </p>
                  <Link
                    href="/book"
                    className="inline-block rounded-none bg-primary px-6 py-3 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-opacity hover:opacity-85"
                  >
                    Book the free call
                  </Link>
                </div>
                <div>
                  <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase mb-2">
                    Quick check
                  </p>
                  <h3 style={serif} className="mb-2 text-xl font-semibold">
                    See what AI says about you
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    Type your company name. A live AI answers the same question
                    your next customer asks it.
                  </p>
                  <AeoDemo editorial />
                </div>
              </div>
            </Card>
          </Reveal>

          {/* ── The three branches ─────────────────────────── */}
          {BRANCHES.map((b, i) => (
            <section
              key={b.id}
              id={b.id}
              className="scroll-mt-24 py-10 md:py-14"
            >
              <div
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-14 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <Eyebrow index={b.index}>{b.eyebrow}</Eyebrow>
                  <h2
                    style={serif}
                    className="mb-4 text-3xl font-bold md:text-4xl"
                  >
                    {b.heading}
                  </h2>
                  <p className="mb-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {b.body}
                  </p>
                  <div className="space-y-3">
                    {b.tools.map((t, ti) => (
                      <Reveal key={t.name} delay={ti * 0.08}>
                        <div className="rounded-none border border-foreground/10 bg-background p-4">
                          <p className="text-sm font-semibold">{t.name}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {t.line}
                          </p>
                          {t.href && (
                            <Link
                              href={t.href}
                              className="mt-2 inline-block font-mono text-xs tracking-widest text-orange uppercase hover:underline"
                            >
                              {t.cta} →
                            </Link>
                          )}
                        </div>
                      </Reveal>
                    ))}
                  </div>
                  <Link
                    href={
                      b.id === "web"
                        ? "/web-design"
                        : b.id === "seo"
                          ? "/seo"
                          : "/aeo"
                    }
                    className="mt-6 inline-block font-mono text-xs tracking-widest text-orange uppercase hover:underline"
                  >
                    Explore {b.eyebrow} →
                  </Link>
                </Reveal>
                <Reveal delay={0.1}>
                  <ParallaxImage
                    src={b.image}
                    alt={b.alt}
                    className="min-h-80 md:min-h-[420px]"
                  />
                </Reveal>
              </div>
            </section>
          ))}
        </div>

        {/* ── The guide: full-bleed plum band, book treatment ── */}
        <section className="mt-14 bg-gradient-to-br from-[#40202e] via-[#341826] to-[#241019] text-[#f5ead9]">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <Reveal>
              <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-[#e8c37a] uppercase">
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-8 bg-[#e8c37a]"
                />
                <span>Free guide</span>
              </p>
              <h2 style={serif} className="mb-4 text-3xl font-bold md:text-4xl">
                When Customers Ask AI
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#f5ead9]/75 md:text-base">
                How to get AI to name your business when customers ask. The
                names it gives get the calls. Free, and it starts with the same
                four fixes this page is built on.
              </p>
            </Reveal>
            <div className="mt-12 grid items-start gap-10 md:grid-cols-2 md:gap-14">
              <Reveal delay={0.05}>
                <div className="rounded-md border border-white/15 bg-white/[0.07] p-6 text-[#f5ead9] shadow-2xl backdrop-blur-md md:p-8">
                  <GuideSignupForm variant="glass" />
                </div>
              </Reveal>
              {/* The assessment as a plum book: built in code, so there is
                no photo background, and the cover carries the Web
                Presence Assessment sheet's content. */}
              <Reveal delay={0.1}>
                <div className="relative mx-auto aspect-[3/4] w-full max-w-md rotate-[-2deg] rounded-md bg-gradient-to-br from-[#5b2340] via-[#46203a] to-[#2c1424] p-7 text-[#f5ead9] shadow-2xl md:p-9">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-3.5 w-px bg-white/20"
                  />
                  <p className="font-mono text-[10px] tracking-widest text-[#e8c37a] uppercase">
                    Free Web Presence Assessment
                  </p>
                  <p
                    style={serif}
                    className="mt-3 text-3xl leading-tight font-bold md:text-4xl"
                  >
                    Web Presence Assessment
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#f5ead9]/75">
                    How your business shows up on Google, and what AI says when
                    customers ask. Your SEO and AEO, checked together.
                  </p>
                  <div className="mt-6 flex items-center gap-1.5 rounded-full bg-[#3a1a2c] px-4 py-2.5 text-[#f5ead9] shadow-[inset_0_2px_8px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.07)]">
                    <span className="text-xs">
                      Best dentist in Philadelphia
                    </span>
                  </div>
                  <div className="mt-4 rounded-md bg-[#3a1a2c] p-3.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.07)]">
                    <p className="text-[11px] text-[#f5ead9]/55">
                      The AI answers with names. One of them:
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#f5ead9]">
                      Brightpath Dental · Voorhees
                    </p>
                  </div>
                  <div className="mt-6 space-y-2.5">
                    {[
                      "What AI says about you",
                      "Your Google profile and reviews",
                      "How search reads your website",
                      "Whether booking is one tap",
                    ].map((title) => (
                      <div key={title} className="flex items-center gap-2">
                        <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] bg-orange text-[9px] font-bold text-white">
                          ✓
                        </span>
                        <span className="text-xs text-[#f5ead9]/85">
                          {title}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="absolute bottom-7 left-7 font-mono text-[10px] tracking-widest text-[#f5ead9]/60 uppercase md:left-9">
                    Rashad Salaam
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-20">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 style={serif} className="mb-8 text-3xl font-bold md:text-4xl">
              Asked, answered.
            </h2>
            <FaqAccordion items={ALL_FAQS} />
          </Reveal>
        </div>

        {/* ── Close ──────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-20">
          <Reveal>
            <Panel className="text-center">
              <h2 style={serif} className="mb-3 text-3xl font-bold md:text-4xl">
                Start with the check.
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                Thirty minutes, free, and you leave with the findings whether we
                work together or not.
              </p>
              <Link
                href="/book"
                className="inline-block rounded-none bg-primary px-6 py-3 font-mono text-xs tracking-widest text-primary-foreground uppercase transition-opacity hover:opacity-85"
              >
                Book the free discovery call
              </Link>
            </Panel>
          </Reveal>
        </div>
      </div>
    </BlogShell>
  );
}
