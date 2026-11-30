import type { Metadata } from "next";
import BlogShell from "@/components/custom/BlogShell";
import DiscoveryForm from "@/components/DiscoveryForm";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "Book a call | Rashad Salaam",
  description:
    "Book a free 30-minute discovery call with Rashad Salaam. Websites and back-office AI automation for Philadelphia-area dental, med spa, law, and therapy practices.",
};

const STEPS = [
  {
    n: "1",
    image: "/images/book-step-intake.jpg",
    alt: "The front desk of a small dental practice",
    title: "Tell me about your practice",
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

const FAQS = [
  {
    q: "How much time do you take on?",
    a: "I hold a full-time engineering role and take a small number of consulting clients at a time. If my calendar shows no slots, that is the honest answer for this month.",
  },
  {
    q: "What does the discovery call cover?",
    a: "We start with your free Web Presence Assessment: how you show up on Google and in AI answers, and what is costing you calls. Then your questions, pressure-tested. You leave with clear next steps, in writing.",
  },
  {
    q: "How do projects start?",
    a: "With the discovery call. We use it to scope the work honestly. If there is a fit, you get a written proposal with a fixed shape and price, and we agree on scope before anything begins.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes. Calls run on Google Meet and project work runs remote, with Philadelphia-area clients able to meet in person when it helps.",
  },
];

export default function BookPage() {
  return (
    <BlogShell>
      <WavesBackdrop image="/images/book-arcs.jpg" />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <Panel>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
            <div className="flex-1">
              <h1 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
                Work with me
              </h1>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                I've spent a decade-plus building web and mobile apps for large
                enterprises, in healthcare, logistics, and finance, places where
                the standards are high and the work has to hold up. I
                bring those same skills to small businesses in the Philadelphia
                area: dentists, med spas, law practices, and therapy practices.
                They all wrestle with the same back office problems: scheduling,
                getting paid, follow-ups. Everyone says to use AI. I make it
                simple and useful for the way you actually work, and you deal
                directly with the person building it.
              </p>
              <p className="mt-5 font-display text-lg italic leading-relaxed md:text-xl">
                Sure, you can one-shot prompt a website. But good luck getting
                it deployed, and keeping it secure and performant. That's why
                I'm here.
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/book-podium-bw.webp"
              alt="Rashad Salaam speaking, in black and white"
              className="mx-auto h-44 w-44 shrink-0 rounded-full border border-foreground/10 object-cover sm:mx-0 md:h-52 md:w-52"
            />
          </div>
        </Panel>

        <section className="mt-12">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            How it
            <br />
            <span className="text-orange">works.</span>
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.n}
                className="overflow-hidden rounded-xl border border-foreground/10 bg-background"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.image}
                  alt={step.alt}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                <p className="font-display text-2xl font-semibold text-orange">
                  {step.n}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            You leave that first call with a plan, and one clear first step
            for your back office.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Why
            <br />
            <span className="text-orange">me.</span>
          </h2>
          <div className="mt-8 overflow-hidden rounded-lg border border-foreground/10 bg-background">
            <div className="grid md:grid-cols-2">
              <div className="space-y-4 p-6 leading-relaxed text-foreground/85 md:p-8">
                <p>
                  I&apos;m the founder building for Philadelphia and New Jersey
                  communities. Not a cold corporation selling from afar.
                </p>
                <p>
                  While I am a technologist, I know that relationships are
                  forged face to face. In me, you get someone who answers
                  the phone, shows up, and whose success is tied to yours.
                  I don&apos;t just hide behind Zoom calls.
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
              <div className="relative min-h-64 border-t border-foreground/10 md:border-t-0 md:border-l">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/book-practice-reception.jpg"
                  alt="The front desk of a bright, established med spa practice"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <Panel className="mt-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold md:text-3xl">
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
            {/* The free guide as two loose sheets fanned in a V — the same
                visual as the AEO page guide card. */}
            <div aria-hidden="true" className="relative mx-auto h-[380px] w-full max-w-sm md:h-[430px]">
              {/* Back sheet: the inside page */}
              <div className="absolute top-0 right-0 bottom-0 my-auto flex h-[300px] w-[64%] rotate-[7deg] flex-col rounded-md border border-black/10 bg-[#fffdf8] p-4 text-neutral-800 shadow-2xl md:h-[340px]">
                <p className="font-mono text-[9px] tracking-widest text-neutral-500 uppercase">
                  What gets checked
                </p>
                <p className="mt-1.5 font-display text-sm font-bold">
                  Your SEO + AEO check
                </p>
                <div className="mt-3 space-y-2">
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
                      <span className="text-[11px] font-medium">{title}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto border-t border-neutral-200 pt-3">
                  <p className="font-mono text-[8px] tracking-widest text-neutral-400 uppercase">
                    Answer share
                  </p>
                  <div className="mt-1.5 flex h-10 items-end gap-1.5">
                    <span className="w-4 bg-neutral-300" style={{ height: "30%" }} />
                    <span className="w-4 bg-neutral-300" style={{ height: "45%" }} />
                    <span className="w-4 bg-neutral-400" style={{ height: "60%" }} />
                    <span className="w-4 bg-orange/70" style={{ height: "80%" }} />
                    <span className="w-4 bg-orange" style={{ height: "100%" }} />
                  </div>
                </div>
              </div>
              {/* Front sheet: the title page */}
              <div className="absolute top-0 bottom-0 left-0 my-auto flex h-[320px] w-[64%] rotate-[-6deg] flex-col rounded-md border border-black/10 bg-[#fffdf8] p-4 text-neutral-800 shadow-2xl md:h-[365px]">
                <p className="font-mono text-[9px] tracking-widest text-orange uppercase">
                  Free Web Presence Assessment
                </p>
                <p className="mt-2 font-display text-[22px] leading-tight font-bold">
                  Web Presence Assessment
                </p>
                <p className="mt-1.5 text-[11px] leading-snug text-neutral-600">
                  How your business shows up on Google, and what AI says when
                  customers ask. Your SEO and AEO, checked together.
                </p>
                <div className="mt-3 flex items-center gap-1.5 rounded-full border border-neutral-300 px-3 py-1.5">
                  <span className="text-[10px] text-neutral-700">
                    best dentist in Philadelphia
                  </span>
                  <span className="h-3 w-[5px] animate-pulse bg-orange" />
                </div>
                <div className="mt-3 rounded-md bg-neutral-100 p-2.5">
                  <p className="text-[9px] text-neutral-500">
                    The AI answers with names. One of them:
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold">
                    Brightpath Dental · Voorhees
                  </p>
                </div>
                <div className="mt-auto space-y-1.5 pt-3">
                  <div className="h-1.5 w-full rounded bg-neutral-200" />
                  <div className="h-1.5 w-11/12 rounded bg-neutral-200" />
                  <div className="h-1.5 w-4/5 rounded bg-neutral-200" />
                </div>
              </div>
            </div>
          </div>
        </Panel>

        <div className="mt-6 max-w-2xl px-1">
          <p className="leading-relaxed font-medium text-foreground/85">
            Still figuring out what you need? Start free. Run the AI
            Visibility Check and see how your practice shows up when
            customers ask AI.
          </p>
          <a
            href="/aeo"
            className="mt-2 inline-block font-mono text-xs tracking-widest uppercase text-orange hover:text-foreground"
          >
            Run the free AI Visibility Check →
          </a>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Questions<span className="text-orange">.</span>
          </h2>
          <div className="mt-8 grid gap-4">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-foreground/10 bg-background p-5"
              >
                <h3 className="font-display text-lg font-semibold">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </BlogShell>
  );
}
