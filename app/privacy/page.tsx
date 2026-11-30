import type { Metadata } from "next";
import BlogShell from "@/components/custom/BlogShell";
import { WavesBackdrop, Panel } from "@/components/custom/surfaces";

export const metadata: Metadata = {
  title: "Privacy Policy | Rashad Salaam",
  description: "How Rashad Media (Salaam Solutions LLC) collects and uses information from this website.",
};

const SECTIONS = [
  {
    title: "What this site collects",
    body: "When you use a form on this site, we receive what you send: your name, email, phone number if you give it, and details about your business and your message. When you run the AI Visibility Check, we receive the business name and city you enter so the report can be prepared and sent to you. The site also uses Google Analytics, which collects standard visit data such as pages viewed, approximate location, and device type.",
  },
  {
    title: "How it is used",
    body: "Form submissions are used to reply to you, deliver the free guide and visibility reports, and provide the services you ask about. Analytics data is used to understand which pages are useful and to improve the site. That is the whole list.",
  },
  {
    title: "What is never done with it",
    body: "Your information is not sold. It is not shared with advertisers. Service providers that run parts of this site (email delivery, scheduling, analytics) process information only to provide those functions.",
  },
  {
    title: "Your choices",
    body: "You can ask what information we hold about you, ask for it to be corrected, or ask for it to be deleted. Reach out through the Book page and it will be handled personally.",
  },
  {
    title: "Changes",
    body: "If this policy changes, the new version will be posted on this page with a new date below.",
  },
];

export default function PrivacyPage() {
  return (
    <BlogShell>
      <WavesBackdrop />
      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-20">
        <p className="font-mono text-[11px] tracking-widest uppercase text-orange">
          Privacy
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Rashad Media is a trade name of Salaam Solutions LLC. This page
          explains, in plain language, what this website collects and what
          happens to it.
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
