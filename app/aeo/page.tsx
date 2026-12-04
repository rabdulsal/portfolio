import type { Metadata } from "next";
import BlogShell from "@/components/custom/BlogShell";
import GuideSignupForm from "@/components/custom/GuideSignupForm";
import AeoDemo from "@/components/custom/AeoDemo";
import AeoStats from "@/components/custom/AeoStats";
import { WavesBackdrop, Panel, Card } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "When Customers Ask AI — Free Guide | Rashad Salaam",
  description:
    "Customers ask AI who to hire now. This free guide shows how to get your business named.",
};

const LOOP = [
  {
    step: "01",
    title: "Complete the profile",
    body: "Every field, every photo, every hour, correct. AI pulls from your profile first. Gaps read as absence.",
    image: "/images/aeo-step-profile.jpg",
    alt: "3D illustration of layered glass profile cards with orange checkmarks, photo thumbnails, and a small clock, one checkbox still empty",
  },
  {
    step: "02",
    title: "Earn reviews on a rhythm",
    body: "Ask after every good job. Reply to every review. Fresh reviews say you are open, active, and trusted.",
    image: "/images/aeo-step-reviews.jpg",
    alt: "3D illustration of a deep teal arrow climbing past gold stars and speech bubbles over stacked glass layers, reviews building over time",
  },
  {
    step: "03",
    title: "Fix your citations",
    body: "Name, address, and phone identical everywhere the web lists you. Mismatches split your record and cost you the mention.",
    image: "/images/aeo-step-citations.jpg",
    alt: "3D illustration of scattered listing cards and map pins aligning into one consistent business listing card with an orange pin",
  },
  {
    step: "04",
    title: "Make booking one tap",
    body: "The AI names you, the customer acts in seconds. A slow booking path hands the job to the next name.",
    image: "/images/aeo-step-booking.jpg",
    alt: "3D illustration of a glass calendar card with one day highlighted in burgundy above a glossy plum button with tap ripples",
  },
];

export default function AeoGuidePage() {
  return (
    <BlogShell>
      <WavesBackdrop />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-14">
        {/* Live demo search: the top of the page, full width */}
        <Card accent className="relative mb-12">
          <span aria-hidden="true" className="beam-ring" />
          <p className="font-mono text-xs text-orange tracking-widest uppercase mb-2">
            Live demo
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            See what the AI says about you
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            Type your company name. A live AI answers the same question your next
            customer asks it.
          </p>
          <AeoDemo />
        </Card>

        <p className="font-mono text-xs text-orange tracking-widest uppercase mb-4">
          AEO · Answer Engine Optimization
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          When customers ask AI, do you show up?
        </h1>
        <div className="rounded-lg border border-foreground/10 bg-background overflow-hidden mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col justify-center p-6 md:p-8 space-y-4 leading-relaxed text-foreground/85">
              <p>
                Customers stopped scrolling ten blue links. They ask ChatGPT, Gemini, or
                Google&apos;s AI Overview one question and take the answer. If your
                business is not in that answer, you do not exist for that customer.
              </p>
              <p>
                Getting picked runs on a system: a complete profile, steady reviews,
                consistent citations, and a booking path that works in seconds. I run that
                system for local practices and service businesses.
              </p>
            </div>
            <div className="relative min-h-80 border-t border-foreground/10 md:min-h-[420px] md:border-t-0 md:border-l">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/aeo-ask-dentist-wide.jpg"
                alt="A customer at a laptop, typing 'best dentist in Philadelphia' into an AI chat"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
        <AeoStats />
        <div className="mb-8">
          <p className="font-mono text-xs text-orange tracking-widest uppercase mb-2">
            The loop
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
            Four fixes. Then keep them current.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Getting into the answer is not one project. It is these four things,
            done once and then kept on a rhythm.
          </p>
        </div>
        <Panel className="mb-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {LOOP.map((item) => (
              <div
                key={item.step}
                className="overflow-hidden rounded-lg border border-foreground/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-64 w-full object-cover md:h-80"
                />
                <div className="flex gap-4 p-5 md:p-6">
                  <span className="font-mono text-xs text-orange tracking-widest pt-1">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-foreground/75 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Free guide: the bottom of the page */}
        <Card>
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <p className="font-mono text-xs text-orange tracking-widest uppercase mb-2">
                Free guide
              </p>
              <h2 className="font-display text-2xl font-bold mb-2">
                When Customers Ask AI
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                How to get AI to name your business when customers ask. The names it
                gives get the calls.
              </p>
              <GuideSignupForm />
            </div>
            {/* The guide as two loose sheets fanned in a V — built as page
                elements, not a picture, so the background stays transparent
                in both themes and the text on the sheets stays exact. */}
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
        </Card>
      </div>
    </BlogShell>
  );
}
