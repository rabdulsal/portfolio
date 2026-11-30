import type { Metadata } from "next";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "Terms of Service | Rashad Salaam",
  description: "The terms that govern use of this website and engagements with Rashad Media (Salaam Solutions LLC).",
};

const SECTIONS = [
  {
    title: "Who you are dealing with",
    body: "This website is operated by Salaam Solutions LLC, doing business as Rashad Media, in the Philadelphia area. The services offered are web design and care, artificial intelligence consulting, and search optimization for small businesses.",
  },
  {
    title: "Discovery calls",
    body: "Discovery calls are free and carry no obligation on either side. Nothing said on a discovery call is a quote or a commitment to take on work.",
  },
  {
    title: "Project engagements",
    body: "Paid work begins only under a written proposal that both sides have agreed to. The proposal sets the scope, the deliverables, the schedule, and the price. Payments are staged against visible deliverables, as set out in the proposal; a stage's payment terms, including any deposit and reschedule terms, are stated in the proposal itself.",
  },
  {
    title: "Free tools and content",
    body: "The AI Visibility Check, the free guide, and the articles on this site are provided for general information. They are a starting point for a conversation, not a guarantee of any particular result.",
  },
  {
    title: "Site content",
    body: "The content of this site belongs to Salaam Solutions LLC unless otherwise noted. Concept websites shown on this site are demonstrations, clearly labeled as such, and are not client work.",
  },
  {
    title: "Liability",
    body: "To the extent permitted by law, liability for any engagement is limited to the amounts paid for that engagement. These terms are governed by the laws of the State of New Jersey.",
  },
  {
    title: "Changes",
    body: "If these terms change, the new version will be posted on this page with a new date below. Questions about these terms can be raised through the Book page.",
  },
];

export default function TermsPage() {
  return (
    <BlogShell>
      <WavesBackdrop />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
          Terms
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          The short version: free calls are free, paid work runs on a written
          proposal with staged payments, and nothing on this site is a
          guarantee. The full terms are below.
        </p>
        <Panel className="mt-10">
          <div className="space-y-8">
            {SECTIONS.map((s) => (
              <section key={s.title}>
                <h2 className="font-display text-lg font-semibold">{s.title}</h2>
                <p className="mt-2 leading-relaxed text-foreground/85">{s.body}</p>
              </section>
            ))}
          </div>
          <p className="mt-10 border-t border-foreground/10 pt-5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
            Last updated: November 29, 2026
          </p>
        </Panel>
      </main>
    </BlogShell>
  );
}
