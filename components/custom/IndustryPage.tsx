import Link from "next/link";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";
import ConceptSlices, { type ConceptSlice } from "@/components/custom/ConceptSlices";
import FaqAccordion from "@/components/custom/FaqAccordion";
import type { FaqItem } from "@/components/custom/faqs";

export type IndustryData = {
  industry: string;
  headline: string;
  intro: string;
  pains: string[];
  conceptName: string;
  conceptBlurb: string;
  conceptFeatures: string[];
  slices: ConceptSlice[];
  sliceImages: string[];
  image: string;
  imageAlt: string;
  faqs?: FaqItem[];
};

export default function IndustryPage({ data }: { data: IndustryData }) {
  return (
    <BlogShell>
      <WavesBackdrop />
      <div className="sticky top-14 z-40 bg-orange text-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-6 py-2.5">
          <span className="font-mono text-xs font-bold tracking-widest uppercase">
            Want this site for your business?
          </span>
          <Link
            href="/book"
            className="font-mono text-xs font-bold tracking-widest uppercase underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            Call me →
          </Link>
        </div>
      </div>
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
          Salaam Solutions · For {data.industry}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
          {data.headline}
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">{data.intro}</p>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            The usual problems
          </h2>
          <Panel className="mt-5">
            <ul className="space-y-3">
              {data.pains.map((pain) => (
                <li key={pain} className="flex gap-3 leading-relaxed text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  {pain}
                </li>
              ))}
            </ul>
          </Panel>
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            What yours could look like
          </h2>
          <Panel className="mt-5">
            <ConceptSlices slices={data.slices} conceptName={data.conceptName} sliceImages={data.sliceImages} />
            <h3 className="mt-8 font-display text-2xl font-semibold">
              {data.conceptName}
            </h3>
            <p className="mt-2 leading-relaxed text-foreground/85">{data.conceptBlurb}</p>
            <ul className="mt-4 space-y-3">
              {data.conceptFeatures.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-foreground/10 pt-4 text-sm text-muted-foreground">
              {data.conceptName} is a concept site built by Salaam Solutions to show
              what is possible. It is a demonstration, not a client.
            </p>
          </Panel>
        </section>

        {data.faqs && data.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
              Questions, answered
            </h2>
            <div className="mt-5">
              <FaqAccordion items={data.faqs} />
            </div>
          </section>
        )}

        <section className="mt-12">
          <Panel>
            <h2 className="font-display text-2xl font-semibold">
              Start with the free check
            </h2>
            <p className="mt-2 leading-relaxed text-foreground/85">
              Before anything else, see what AI says about your practice today.
              The AI Visibility Check is free, takes a minute, and the full
              answer comes to your email.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/aeo"
                className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-5 py-2.5 rounded-lg tracking-wide hover:bg-orange/90 transition-colors"
              >
                Run the free check
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 border border-foreground/20 text-foreground font-mono text-xs px-5 py-2.5 rounded-lg tracking-wide hover:border-foreground/40 transition-colors"
              >
                Book a free discovery call
              </Link>
            </div>
          </Panel>
        </section>
      </main>
    </BlogShell>
  );
}
