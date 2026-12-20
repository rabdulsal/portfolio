import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";
import BlogShell from "@/components/custom/BlogShell";
import DiscoveryForm from "@/components/DiscoveryForm";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";
import FaqAccordion from "@/components/custom/FaqAccordion";
import { BOOK_FAQS } from "@/components/custom/faqs";
import { Reveal, ParallaxImage, ScanBar } from "@/components/custom/PresenceFx";
import AssessmentBook from "@/components/custom/AssessmentBook";

export const metadata: Metadata = {
  title: "Book a call | Rashad Salaam",
  description:
    "Book a free 30-minute discovery call with Rashad Salaam. Websites and back-office AI automation for Philadelphia-area dental, med spa, law, and therapy practices.",
};

// House style (Specimen A, chosen 2026-12-05): Playfair headlines,
// numbered rule eyebrows, sharp square corners — same treatment as
// /services. Playfair loads per page, not through --font-display.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground">
      {n ? <span className="font-semibold text-orange">{n}</span> : null}
      <span className="h-px w-10 bg-orange" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

const STEPS = [
  {
    n: "1",
    image: "/images/book-step-intake.jpg",
    alt: "The front desk of a small dental practice",
    title: "Tell me about your business",
    body: "Fill out the short form below. It takes two minutes and it means we start the call already knowing your situation.",
  },
  {
    n: "2",
    image: "/images/book-step-talk.jpg",
    alt: "A conversation across the desk in a small law office",
    title: "Talk",
    body: "We meet on Google Meet for a free 30-minute discovery call. Before we meet, I run your free Web Presence Assessment, so we start with your results: your SEO, your AEO, and the gaps between you and the call.",
  },
  {
    n: "3",
    image: "/images/book-step-plan.jpg",
    alt: "A written plan in a notebook on a doctor's office desk",
    title: "Leave with a plan",
    body: "You get written next steps after the call. If a project makes sense, you get a scoped proposal with a fixed shape and price before anything begins.",
  },
];

// Book-page keeper from the old local FAQ set; the rest of the section
// now draws from the canonical set in components/custom/faqs.ts.
const TIME_FAQ = {
  q: "How much time do you take on?",
  a: "I keep my client count small, on purpose. Fewer clients means extraordinary quality and service for each one. If my calendar shows no slots, that is the honest answer for this month.",
};

export default function BookPage() {
  return (
    <BlogShell>
      <WavesBackdrop image="/images/book-arcs.jpg" />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <Reveal>
          <Panel>
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
              <div className="flex-1">
                <Eyebrow>Start here</Eyebrow>
                <h1
                  style={serif}
                  className="mt-4 text-3xl font-semibold leading-tight md:text-5xl"
                >
                  Work with me
                </h1>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  I've spent a decade-plus building web and mobile apps for
                  large enterprises, in healthcare, logistics, and finance,
                  places where the standards are high and the work has to hold
                  up. I bring those same skills to small businesses in the
                  Philadelphia area: dentists, med spas, law practices, and
                  therapy practices. They all wrestle with the same back office
                  problems: scheduling, getting paid, follow-ups. Everyone says
                  to use AI. I make it simple and useful for the way you
                  actually work, and you deal directly with the person building
                  it.
                </p>
                <p
                  style={serif}
                  className="mt-5 text-lg italic leading-relaxed md:text-xl"
                >
                  Sure, you can one-shot prompt a website. But good luck getting
                  it deployed, and keeping it secure and performant. That's why
                  I'm here.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/book-podium-bw.webp"
                alt="Rashad Salaam speaking, in black and white"
                className="mx-auto h-44 w-44 shrink-0 rounded-none border border-foreground/10 object-cover sm:mx-0 md:h-52 md:w-52"
              />
            </div>
          </Panel>
        </Reveal>
        <div className="mt-10">
          <ScanBar />
        </div>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="01">How it works</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              How it <span className="text-orange italic">works.</span>
            </h2>
            <div className="mt-10 space-y-12 md:space-y-16">
              {STEPS.map((step, i) => (
                <Reveal key={step.n}>
                  <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                    <ParallaxImage
                      src={step.image}
                      alt={step.alt}
                      className={`aspect-[4/3] ${i % 2 === 1 ? "md:order-2" : ""}`}
                    />
                    <div>
                      <p
                        style={serif}
                        className="text-4xl font-semibold text-orange md:text-5xl"
                      >
                        {step.n}
                      </p>
                      <h3
                        style={serif}
                        className="mt-3 text-2xl font-semibold md:text-3xl"
                      >
                        {step.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              You leave that first call with a plan, and one clear first step
              for your back office.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="02">Why me</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              Why <span className="text-orange italic">me.</span>
            </h2>
            <div className="mt-8 overflow-hidden rounded-none border border-foreground/10 bg-background">
              <div className="grid md:grid-cols-2">
                <div className="space-y-4 p-6 leading-relaxed text-foreground/85 md:p-8">
                  <p>
                    I&apos;m the founder building for Philadelphia and New
                    Jersey communities. Not a cold corporation selling from
                    afar.
                  </p>
                  <p>
                    While I am a technologist, I know that relationships are
                    forged face to face. In me, you get someone who answers the
                    phone, shows up, and whose success is tied to yours. I
                    don&apos;t just hide behind Zoom calls.
                  </p>
                  <div>
                    <p>For most practices, it starts the same way:</p>
                    <ul className="mt-3 space-y-2">
                      <li className="flex gap-2.5">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                        <span>
                          A website that works, one customers can find on Google
                          and in AI answers.
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                        <span>
                          Then a cleaner back office: scheduling, payments, and
                          follow-ups.
                        </span>
                      </li>
                      <li className="flex gap-2.5">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                        <span>Simple AI handles the repetitive parts.</span>
                      </li>
                    </ul>
                    <p className="mt-3">Easier to find, easier to run.</p>
                  </div>
                </div>
                <ParallaxImage
                  bare
                  src="/images/book-practice-reception.jpg"
                  alt="The front desk of a bright, established med spa practice"
                  className="min-h-64 border-t border-foreground/10 md:border-t-0 md:border-l"
                />
              </div>
            </div>
          </section>
        </Reveal>

        <div id="book" className="mt-12 scroll-mt-24">
          <Eyebrow n="03">Book the call</Eyebrow>
        </div>
        <Reveal>
          <Panel className="mt-5">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 style={serif} className="text-2xl font-bold md:text-3xl">
                  Free discovery call · 30 minutes
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Ready to talk? Tell me a little about your practice, then pick
                  a time that suits you. Before we meet, I run a free Web
                  Presence Assessment on your business: how you show up on
                  Google, and what AI says when customers ask. We start the call
                  with your results. No charge and no pitch.
                </p>
                <DiscoveryForm />
              </div>
              {/* The Web Presence Assessment as the plum book — the
                current version, shared with /services. */}
              <AssessmentBook />
            </div>
          </Panel>
        </Reveal>

        <div className="mt-6 max-w-2xl px-1">
          <p className="leading-relaxed font-medium text-foreground/85">
            Still figuring out what you need? Start free. Run the AI Visibility
            Check and see how your practice shows up when customers ask AI.
          </p>
          <a
            href="/aeo"
            className="mt-2 inline-block font-mono text-xs tracking-widest uppercase text-orange hover:text-foreground"
          >
            Run the free AI Visibility Check →
          </a>
        </div>

        <Reveal>
          <section className="mt-12">
            <Eyebrow n="04">Questions</Eyebrow>
            <h2
              style={serif}
              className="mt-4 text-4xl font-bold leading-tight md:text-5xl"
            >
              Questions<span className="text-orange">.</span>
            </h2>
            <div className="mt-8">
              <FaqAccordion items={[...BOOK_FAQS, TIME_FAQ]} />
            </div>
          </section>
        </Reveal>
      </main>
    </BlogShell>
  );
}
