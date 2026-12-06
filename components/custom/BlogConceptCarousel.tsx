"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

// Hero carousel for the website-rebuild blog post, at Rashad's direction
// (2026-11-30): instead of a large photo of Rashad, the post opens with a
// wide, auto-cycling carousel of the five concept-site HOMEPAGES (one per
// specialty). Clicking the current slide opens a lightbox with the whole
// homepage preview large, a caption underneath, and click-through to the
// other homepages. Screenshots are the same files the homepage Projects
// carousel uses, in public/screenshots/.
const SLIDES = [
  { name: "Brightpath Dental", industry: "For dentists", src: "/screenshots/brightpath-dental.jpg", href: "/web-design-for-dentists" },
  { name: "Aurelia Med Spa", industry: "For med spas", src: "/screenshots/aurelia-med-spa.jpg", href: "/web-design-for-med-spas" },
  { name: "Lin Law", industry: "For law practices", src: "/screenshots/lin-law.jpg", href: "/web-design-for-attorneys" },
  { name: "Juniper Grove Counseling", industry: "For therapy practices", src: "/screenshots/juniper-grove.jpg", href: "/web-design-for-therapists" },
  { name: "Align Chiropractic", industry: "For chiropractors", src: "/screenshots/align-chiropractic.jpg", href: "/web-design-for-chiropractors" },
];

export default function BlogConceptCarousel() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const go = (next: number) => setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  const s = SLIDES[index];

  useEffect(() => {
    if (open || paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, [open, paused]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const navButtons = (large: boolean) => (
    <div className="flex items-center gap-2">
      <button onClick={(e) => { e.stopPropagation(); go(index - 1); }} aria-label="Previous homepage" className={`flex ${large ? "h-10 w-10" : "h-8 w-8"} items-center justify-center rounded-none border border-foreground/20 text-foreground hover:border-foreground/40 transition-colors`}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); go(index + 1); }} aria-label="Next homepage" className={`flex ${large ? "h-10 w-10" : "h-8 w-8"} items-center justify-center rounded-none border border-foreground/20 text-foreground hover:border-foreground/40 transition-colors`}>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );

  const dots = (onDark: boolean) => (
    <div className="flex items-center gap-1.5">
      {SLIDES.map((sl, i) => (
        <button key={sl.name} onClick={(e) => { e.stopPropagation(); go(i); }} aria-label={`Go to ${sl.name}`} className={`rounded-full transition-all duration-300 ${i === index ? "w-7 h-1.5 bg-orange" : `w-1.5 h-1.5 ${onDark ? "bg-white/40 hover:bg-white/70" : "bg-foreground/20 hover:bg-foreground/40"}`}`} />
      ))}
    </div>
  );

  return (
    <div className="mt-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative overflow-hidden rounded-none border border-foreground/10">
        <button onClick={() => setOpen(true)} className="block w-full cursor-zoom-in" aria-label={`Expand the ${s.name} homepage preview`} title="Click to expand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={s.src} src={s.src} alt={`${s.name} concept homepage`} className="aspect-[16/9] w-full object-cover object-top" />
        </button>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 pt-12">
          <div className="text-left">
            <p className="font-mono text-[10px] tracking-widest uppercase text-orange">{s.industry} · Concept homepage</p>
            <p style={serif} className="mt-1 text-lg font-semibold text-white">{s.name}</p>
          </div>
          <div className="pointer-events-auto flex items-center gap-3">
            {dots(true)}
            {navButtons(false)}
          </div>
        </div>
      </div>
      <p className="mt-3 font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
        {index + 1} / {SLIDES.length} · The five concept homepages · Click the image to expand ⤢
      </p>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={`${s.name} homepage, expanded`}>
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-none border border-foreground/15 bg-background p-6 shadow-2xl md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
                Concept homepages · {index + 1} / {SLIDES.length}
              </p>
              <div className="flex items-center gap-2">
                {navButtons(true)}
                <button onClick={() => setOpen(false)} aria-label="Close expanded view" className="flex h-10 w-10 items-center justify-center rounded-none border border-foreground/20 text-foreground hover:border-foreground/40 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={`${s.name} concept homepage, full preview`} className="mt-6 w-full h-auto max-h-[68vh] object-contain rounded-none" />
            <div className="mt-6">
              <p className="font-mono text-xs tracking-widest uppercase text-orange">{s.industry}</p>
              <h4 style={serif} className="mt-2 text-3xl font-semibold">{s.name}</h4>
              <p className="mt-2 leading-relaxed text-foreground/85">
                A concept homepage built by Rashad Media to show what a practice like this could have. It is a demonstration, not a client.
              </p>
              <Link href={s.href} className="mt-4 inline-block font-mono text-xs tracking-widest uppercase text-orange hover:text-foreground">
                See the page for this kind of practice →
              </Link>
            </div>
            <div className="mt-8">{dots(false)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
