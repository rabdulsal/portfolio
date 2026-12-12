import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";
import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { Panel } from "@/components/custom/surfaces";
import { Reveal, ParallaxImage, ScanBar } from "@/components/custom/PresenceFx";
import FaqAccordion from "@/components/custom/FaqAccordion";
import { SERVICE_FAQS } from "@/components/custom/faqs";

export const metadata: Metadata = {
  title: "SEO — Get Found on Google | Rashad Salaam",
  description:
    "Local search optimization for practices: a complete Google profile, reviews on a rhythm, and one consistent set of details everywhere — so nearby customers find you first.",
};

// House style (Specimen A): Playfair headlines, numbered rule
// eyebrows, sharp square corners, scrollcraft motion — the same
// treatment as /services, /book, and /aeo.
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

const ROWS = [
  {
    n: "01",
    title: "Your profile does the selling",
    body: "For a local practice, the Google profile is the storefront: fields, photos, hours, services. Most profiles sit half-finished. A complete one is the cheapest visibility you will ever buy.",
    image: "/images/home-help-search.jpg",
    alt: "A glass map with a gold location pin",
  },
  {
    n: "02",
    title: "Reviews on a rhythm",
    body: "97% of customers read reviews before they choose. Fresh reviews say open, active, and trusted — so the ask happens after every good visit, and every review gets a reply.",
    image: "/images/aeo-stat-reviews.jpg",
    alt: "A patient leaving a review on his phone at the front desk",
  },
  {
    n: "03",
    title: "One set of details, everywhere",
    body: "Name, address, and phone, identical everywhere the web lists you. Mismatches split your record, and a split record loses to the practice whose details agree.",
    image: "/images/aeo-step-citations.jpg",
    alt: "Listing cards and map pins aligning into one consistent business listing",
  },
];

// From the canonical FAQ set: the assessment, after launch, outside
// Philadelphia, fixing an existing site, and AEO.
const SEO_FAQS = [
  SERVICE_FAQS[1],
  SERVICE_FAQS[5],
  SERVICE_FAQS[7],
  SERVICE_FAQS[8],
  SERVICE_FAQS[9],
];

export default function SeoPage() {
  return (
    <BlogShell>
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <Reveal>
          <Eyebrow>Services · Search optimization</Eyebrow>
          <h1
            style={serif}
            className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl"
          >
            Get <span className="text-orange italic">found</span> on Google.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            When someone nearby needs a dentist, a lawyer, a therapist, they
            search. Google shows a map, a few names, and their reviews. Search
            optimization is the work that puts your name in that row — and keeps
            it there.
          </p>
        </Reveal>
        <div className="mt-10">
          <ScanBar />
        </div>

        <div className="mt-12 space-y-14 md:space-y-20">
          {ROWS.map((row, i) => (
            <Reveal key={row.n}>
              <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                <ParallaxImage
                  src={row.image}
                  alt={row.alt}
                  className={`aspect-[4/3] ${i % 2 === 1 ? "md:order-2" : ""}`}
                />
                <div>
                  <p className="font-mono text-xs tracking-widest text-orange">
                    {row.n}
                  </p>
                  <h2
                    style={serif}
                    className="mt-3 text-2xl font-bold md:text-3xl"
                  >
                    {row.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {row.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Panel className="mt-16">
            <Eyebrow>Where do you stand?</Eyebrow>
            <h2 style={serif} className="mt-4 text-2xl font-bold md:text-3xl">
              Your standing is part of the assessment.
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              The free Web Presence Assessment includes your local standing: how
              you show up on Google and in AI answers, against the practices
              your customers also find. One report, and you know what to fix
              first.
            </p>
            {/* <p className="mt-4 text-sm text-muted-foreground">
              Google profile setup or fix from $495. SEO and AEO setup
              sprint from $1,500.
            </p> */}
            <Link
              href="/book"
              className="mt-6 inline-block rounded-none bg-orange px-6 py-3 font-mono text-xs font-bold tracking-widest text-white uppercase transition-opacity hover:opacity-85"
            >
              Book the free discovery call
            </Link>
          </Panel>
        </Reveal>

        <Reveal>
          <div className="mt-16">
            <Eyebrow>Questions</Eyebrow>
            <h2
              style={serif}
              className="mt-4 mb-8 text-3xl font-bold md:text-4xl"
            >
              Asked, answered.
            </h2>
            <FaqAccordion items={SEO_FAQS} />
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-14 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            The other services:{" "}
            <Link
              href="/web-design"
              className="text-orange hover:text-foreground"
            >
              Web design
            </Link>{" "}
            ·{" "}
            <Link href="/aeo" className="text-orange hover:text-foreground">
              AI answers
            </Link>{" "}
            ·{" "}
            <Link
              href="/services"
              className="text-orange hover:text-foreground"
            >
              All services
            </Link>
          </p>
        </Reveal>

        <Reveal>
          <Panel className="mt-8 text-center">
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
      </main>
    </BlogShell>
  );
}
