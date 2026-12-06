import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";
import BlogShell from "@/components/custom/BlogShell";
import GuideSignupForm from "@/components/custom/GuideSignupForm";
import AeoDemo from "@/components/custom/AeoDemo";
import AeoStats from "@/components/custom/AeoStats";
import { WavesBackdrop, Panel, Card } from "@/components/custom/surfaces";
import { Reveal, ParallaxImage } from "@/components/custom/PresenceFx";
import AssessmentBook from "@/components/custom/AssessmentBook";

// House style (Specimen A): Playfair headlines, numbered rule
// eyebrows, sharp square corners — same treatment as /services
// and /book.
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
        <Reveal className="mb-20">
          <Card accent className="relative mb-12">
            <span aria-hidden="true" className="beam-ring" />
            <Eyebrow>Live demo</Eyebrow>
            <h2
              style={serif}
              className="text-2xl md:text-3xl font-bold mt-4 mb-2"
            >
              See what the AI says about you
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Type your company name. A live AI answers the same question your
              next customer asks it.
            </p>
            <AeoDemo />
          </Card>
        </Reveal>

        <Eyebrow>AEO · Answer Engine Optimization</Eyebrow>
        <h1
          style={serif}
          className="text-4xl md:text-5xl font-bold leading-tight mt-4 mb-10"
        >
          When customers ask AI, do you{" "}
          <span className="text-orange italic">show up?</span>
        </h1>
        <Reveal>
          <div className="rounded-none border border-foreground/10 bg-background overflow-hidden mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="flex flex-col justify-center p-6 md:p-8 space-y-4 leading-relaxed text-foreground/85">
                <p>
                  Customers stopped scrolling ten blue links. They ask ChatGPT,
                  Gemini, or Google&apos;s AI Overview one question and take the
                  answer. If your business is not in that answer, you do not
                  exist for that customer.
                </p>
                <p>
                  Getting picked runs on a system: a complete profile, steady
                  reviews, consistent citations, and a booking path that works
                  in seconds. I run that system for local practices and service
                  businesses.
                </p>
              </div>
              <ParallaxImage
                bare
                src="/images/aeo-ask-dentist-wide.jpg"
                alt="A customer at a laptop, typing 'best dentist in Philadelphia' into an AI chat"
                className="min-h-80 border-t border-foreground/10 md:min-h-[420px] md:border-t-0 md:border-l"
              />
            </div>
          </div>
        </Reveal>
        <AeoStats />
        <div className="mb-8">
          <Eyebrow n="01">The loop</Eyebrow>
          <h2
            style={serif}
            className="text-2xl md:text-3xl font-bold mt-4 mb-2"
          >
            Four fixes. Then keep them current.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Getting into the answer is not one project. It is these four things,
            done once and then kept on a rhythm.
          </p>
        </div>
        <Reveal>
          <Panel className="mb-12">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {LOOP.map((item) => (
                <div
                  key={item.step}
                  className="overflow-hidden rounded-none border border-foreground/10"
                >
                  <ParallaxImage
                    bare
                    src={item.image}
                    alt={item.alt}
                    className="h-64 md:h-80"
                  />
                  <div className="flex gap-4 p-5 md:p-6">
                    <span className="font-mono text-xs text-orange tracking-widest pt-1">
                      {item.step}
                    </span>
                    <div>
                      <h3 style={serif} className="text-lg font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-foreground/75 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </Reveal>

        {/* Free guide: the bottom of the page */}
        <Reveal>
          <Card>
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <Eyebrow n="02">Free guide</Eyebrow>
                <h2 style={serif} className="text-2xl font-bold mt-4 mb-2">
                  When Customers Ask AI
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  How to get AI to name your business when customers ask. The
                  names it gives get the calls.
                </p>
                <GuideSignupForm />
              </div>
              {/* The Web Presence Assessment as the plum book — the
                current version, shared with /services and /book. */}
              <AssessmentBook />
            </div>
          </Card>
        </Reveal>
      </div>
    </BlogShell>
  );
}
