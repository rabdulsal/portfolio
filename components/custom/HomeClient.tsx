"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";

// House style (Specimen A): Playfair headlines, numbered rule
// eyebrows, sharp square corners — same treatment as /services,
// /book, and /aeo.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

function Eyebrow({
  n,
  children,
  className = "",
}: {
  n?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground ${className}`}
    >
      {n ? <span className="font-semibold text-orange">{n}</span> : null}
      <span className="h-px w-10 bg-orange" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

import CredentialStrip from "@/components/custom/CredentialStrip";
import ProjectCarousel from "@/components/custom/ProjectCarousel";
import PrepRallyShowcase from "@/components/custom/PrepRallyShowcase";
import SiteNav from "@/components/custom/SiteNav";

// ── Data ──────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    name: "BossMan",
    description:
      "Field service CRM for home contractors — job dispatch, invoicing, AI receptionist, and Stripe billing. A Salaam Solutions LLC product serving HVAC, plumbing, and electrical trades.",
    tags: ["React", "TypeScript", "Fastify", "PostgreSQL", "Stripe", "Drizzle"],
    url: "https://getbossman.com",
    image: "/screenshots/bossman.png",
    highlight: false,
  },
  {
    name: "Brightpath Dental",
    description:
      "Concept website for a dental practice, built by Rashad Media: online booking, services and pricing up front, and patient support that answers before the phone rings.",
    tags: ["Concept", "Web Design", "Online Booking", "Dental"],
    url: "/web-design-for-dentists",
    image: "/screenshots/brightpath-dental.jpg",
    highlight: false,
  },
  {
    name: "Aurelia Med Spa",
    description:
      "Concept website for a med spa, built by Rashad Media: treatment booking that carries your pick into the form, memberships, and aftercare support.",
    tags: ["Concept", "Web Design", "Online Booking", "Med Spa"],
    url: "/web-design-for-med-spas",
    image: "/screenshots/aurelia-med-spa.jpg",
    highlight: false,
  },
  {
    name: "Lin Law",
    description:
      "Concept website for a solo law practice, built by Rashad Media: fees up front, a wills-versus-trusts guide, and consultation booking that confirms itself.",
    tags: ["Concept", "Web Design", "Online Booking", "Law"],
    url: "/web-design-for-attorneys",
    image: "/screenshots/lin-law.jpg",
    highlight: false,
  },
  {
    name: "Juniper Grove Counseling",
    description:
      "Concept website for a therapy practice, built by Rashad Media: calm online booking with intake built in, first-visit answers, and resources for clients.",
    tags: ["Concept", "Web Design", "Online Booking", "Therapy"],
    url: "/web-design-for-therapists",
    image: "/screenshots/juniper-grove.jpg",
    highlight: false,
  },
  {
    name: "Align Chiropractic",
    description:
      "Concept website for a chiropractic practice, built by Rashad Media: services and prices before booking, a new patient guide, and booking in thirty seconds.",
    tags: ["Concept", "Web Design", "Online Booking", "Chiropractic"],
    url: "/web-design-for-chiropractors",
    image: "/screenshots/align-chiropractic.jpg",
    highlight: false,
  },
];

const HELP_AREAS = [
  {
    title: "Web design",
    href: "/web-design",
    linkText: "Websites that book",
    image: "/images/home-help-web.jpg",
    body: "A website customers can find, with services and prices up front and booking wired in. Built, deployed, and kept secure and fast, so you never have to touch the machinery.",
  },
  {
    title: "AI consulting",
    href: "/services",
    linkText: "See services",
    image: "/images/home-help-ai.jpg",
    body: "AI wired into the work you already do: scheduling, payments, follow-ups, the inbox. Bring the report or the spreadsheet that eats your afternoon. I map the right tools to it, set them up, and build the custom piece when the shelf runs out.",
  },
  {
    title: "Search optimization",
    href: "/seo",
    linkText: "Get found on Google",
    image: "/images/home-help-search.jpg",
    body: "Get found on Google, and get named when customers ask AI. I audit how your business shows up in both, fix what is wrong, and keep it right as the answers change.",
  },
];

// ── Main page ─────────────────────────────────────────────────────────────────

export type LatestPost = {
  slug: string;
  title: string;
  excerpt: string;
  dateLabel: string;
  readMinutes: number;
  series?: string;
  seriesNumber?: number;
  image?: string;
};

export default function HomeClient({
  latestPost,
}: {
  latestPost?: LatestPost | null;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── Fixed Nav ─────────────────────────────────────────────────── */}
      <SiteNav variant="fixed" />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-background">
        <div className="grain-overlay" />
        <div className="dot-grid" />

        {/* Glow orb behind photo */}
        <div className="absolute top-1/3 right-[5%] w-[500px] h-[500px] rounded-full bg-orange/[0.04] blur-[120px] pointer-events-none z-0" />

        <div className="relative z-10 flex-1 flex items-end max-w-6xl mx-auto w-full px-6 pb-16 pt-32">
          <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-8 items-end">
            {/* Left: name + sub */}
            <div className="lg:col-span-3 flex flex-col gap-5">
              {/* Section label */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  AI CONSULTING · WEB DESIGN · SEARCH OPTIMIZATION
                </span>
              </div>

              {/* Oversized name */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="font-extrabold leading-[0.9] tracking-tighter text-white"
                style={{
                  fontSize: "clamp(64px, 11vw, 152px)",
                  fontFamily: `${playfair.style.fontFamily}, Georgia, serif`,
                }}
              >
                RASHAD
                <br />
                SALAAM
              </motion.h1>

              {/* Subtitle bar */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex items-center gap-3"
              >
                <span className="h-px w-6 bg-orange" />
                <span className="font-mono text-xs text-orange tracking-[0.2em] uppercase">
                  Builder · Operator · Partner
                </span>
              </motion.div>

              {/* One-liner */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-muted-foreground text-base max-w-md leading-relaxed"
              >
                A decade building enterprise-grade software. CIO 100 Award
                winner. Published AI researcher. Founder at{" "}
                <span className="text-white">Salaam Solutions LLC</span>.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.65 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-5 py-2.5 rounded-none tracking-wide hover:bg-orange/90 transition-colors"
                >
                  View My Work
                </a>
                <a
                  href="mailto:rabdulsalaam@gmail.com"
                  className="inline-flex items-center gap-2 border border-[hsl(var(--border-subtle))] text-muted-foreground font-mono text-xs px-5 py-2.5 rounded-none tracking-wide hover:border-white/30 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Get in Touch
                </a>
              </motion.div>
            </div>

            {/* Right: photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-2 flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Orange top line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-orange z-10" />
                {/* Photo */}
                <div className="w-[260px] lg:w-[320px] aspect-[3/4] overflow-hidden relative bg-[hsl(var(--surface))]">
                  <img
                    src="https://res.cloudinary.com/djhqucpvr/image/upload/v1744694549/t5qicy62lx8uah5ky0zc.png"
                    alt="Rashad Salaam"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent pointer-events-none" />
                </div>
                {/* Social links beside photo */}
                <div className="absolute -right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4 hidden lg:flex">
                  {[
                    {
                      icon: Github,
                      href: "https://github.com/rabdulsal",
                      label: "GitHub",
                    },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/rashadabdulsalaam/",
                      label: "LinkedIn",
                    },
                    {
                      icon: Mail,
                      href: "mailto:rabdulsalaam@gmail.com",
                      label: "Email",
                    },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-muted-foreground hover:text-white transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="relative z-10 flex justify-center pb-8"
        >
          <a
            href="#credentials"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors"
          >
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>
      </section>

      {/* ── Credential Strip ──────────────────────────────────────────── */}
      <div id="credentials">
        <CredentialStrip />
      </div>

      {/* ── What I do ──────────────────────────────────────────── */}
      <section
        id="help"
        className="py-24 border-t border-[hsl(var(--border-subtle))]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <Eyebrow n="01" className="mb-4">What I do</Eyebrow>
            <h2 style={serif} className="font-bold text-4xl md:text-5xl text-white mb-10 leading-tight">
              What I <span className="text-orange italic">do.</span>
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HELP_AREAS.map((area) => (
              <div
                key={area.title}
                className="bento-card bg-[hsl(var(--surface))] rounded-none overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={area.image}
                  alt=""
                  className="h-44 w-full object-cover"
                />
                <div className="p-6">
                  <h3 style={serif} className="text-lg font-semibold text-white">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {area.body}
                  </p>
                  <a
                    href={area.href}
                    className="mt-4 inline-block font-mono text-xs text-orange tracking-widest uppercase hover:text-foreground transition-colors"
                  >
                    {area.linkText} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ──────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="py-24 border-t border-[hsl(var(--border-subtle))]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <Eyebrow n="02" className="mb-4">Selected work</Eyebrow>
            <h2 style={serif} className="font-bold text-4xl md:text-5xl text-white mb-3 leading-tight">
              Selected <span className="text-orange italic">work.</span>
            </h2>
            <p className="text-muted-foreground mb-10 max-w-lg">
              Live products in the real world, and concept sites that show what
              your practice could have.
            </p>
          </motion.div>

          <ProjectCarousel projects={PROJECTS} />

          <div className="mt-8">
            <PrepRallyShowcase />
          </div>
        </div>
      </section>

      {/* ── Writing ───────────────────────────────────────────────────── */}
      {latestPost && (
        <section
          id="writing"
          className="py-24 border-t border-[hsl(var(--border-subtle))]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <Eyebrow n="03" className="mb-4">Latest writing</Eyebrow>
              <h2 style={serif} className="font-bold text-4xl md:text-5xl text-white mb-3 leading-tight">
                Latest <span className="text-orange italic">writing.</span>
              </h2>
              <p className="text-muted-foreground mb-10 max-w-lg">
                Plain-English writing for practice owners: getting found,
                getting booked, getting paid, and the bigger AI stories when
                they count.
              </p>
            </motion.div>

            <motion.a
              href={`/blog/${latestPost.slug}/`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bento-card group flex flex-col sm:flex-row gap-6 sm:gap-8 bg-[hsl(var(--surface))] rounded-none p-5 sm:p-6 max-w-3xl"
            >
              {latestPost.image && (
                <img
                  src={latestPost.image}
                  alt=""
                  loading="lazy"
                  className="w-full sm:w-48 shrink-0 aspect-square object-cover rounded-none border border-white/10"
                />
              )}
              <div className="flex flex-col justify-center min-w-0">
                <p className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
                  {latestPost.series
                    ? `${latestPost.series}${latestPost.seriesNumber ? ` · No. ${latestPost.seriesNumber}` : ""} · `
                    : ""}
                  {latestPost.dateLabel} · {latestPost.readMinutes} min read
                </p>
                <h3 style={serif} className="mt-2 text-xl md:text-2xl font-semibold text-white group-hover:text-orange transition-colors">
                  {latestPost.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {latestPost.excerpt}
                </p>
                <span className="mt-4 font-mono text-xs text-orange tracking-widest uppercase">
                  Read the post →
                </span>
              </div>
            </motion.a>

            <a
              href="/blog/"
              className="inline-block mt-6 font-mono text-xs text-muted-foreground hover:text-white transition-colors tracking-widest uppercase"
            >
              All posts →
            </a>
          </div>
        </section>
      )}

      {/* ── Contact ───────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-24 border-t border-[hsl(var(--border-subtle))]"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <Eyebrow n="04" className="mb-4">Let's talk</Eyebrow>
            <h2 style={serif} className="font-bold text-4xl md:text-5xl text-white mb-10 leading-tight">
              Let's <span className="text-orange italic">talk.</span>
            </h2>
          </motion.div>

          <div className="bento-card bg-[hsl(var(--surface))] rounded-none p-6 md:p-8 mb-10">
            <div className="grid items-start gap-8 md:grid-cols-[auto_1fr]">
              <div className="flex flex-col items-center md:items-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about-headshot-bw.webp"
                  alt="Rashad Salaam"
                  className="h-44 w-44 rounded-none border border-white/10 object-cover md:h-52 md:w-52"
                />
                <p className="mt-4 text-center text-sm italic text-muted-foreground md:text-left">
                  Builder · Operator · Partner
                </p>
              </div>
              <div className="space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  My name is Rashad Salaam. I am a proud father, software
                  developer, and health enthusiast. I've been in the software
                  industry for well over a decade now, with experience building
                  enterprise-grade technology for healthcare firms, logistics
                  companies, finance, and retail.
                </p>
                <p>
                  I have a deep respect for small businesses. I want to take the
                  high standards and best practices used by large institutions
                  to empower Philadelphia and New Jersey area business owners.
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/signature.png"
                  alt="Signature of Rashad Salaam"
                  className="ml-auto block h-20 w-auto pt-3 dark:hidden"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/signature-white.png"
                  alt="Signature of Rashad Salaam"
                  className="ml-auto hidden h-20 w-auto pt-3 dark:block"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center mb-8">
            <a
              href="/book"
              className="inline-flex items-center gap-2 bg-orange text-background font-mono text-xs font-bold px-6 py-3 rounded-none tracking-wide hover:bg-orange/90 transition-colors"
            >
              Book a call →
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="border-t border-[hsl(var(--border-subtle))] py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <img
            src="https://res.cloudinary.com/djhqucpvr/image/upload/v1744870439/qy3rpcppyfp6cs4nwv52.png"
            alt="Rashad Salaam"
            width={30}
            height={30}
            className="rounded-full block"
          />
          <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
            © {new Date().getFullYear()} Salaam Solutions LLC · All rights
            reserved
          </span>
          <div className="flex items-center gap-6">
            {[
              { label: "GitHub", href: "https://github.com/rabdulsal" },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/rashadabdulsalaam/",
              },
              { label: "Blog", href: "/blog/" },
              { label: "Email", href: "mailto:rabdulsalaam@gmail.com" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={
                  label !== "Email" && label !== "Blog" ? "_blank" : undefined
                }
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-muted-foreground hover:text-white transition-colors tracking-widest uppercase"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
