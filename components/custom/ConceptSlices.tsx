"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type ConceptSlice = {
  title: string;
  label: string;
  body: string;
  points: string[];
};

// The concept section's gallery: a horizontal scroll strip of square
// thumbnails, one per big-ticket slice of the concept site (scheduling,
// forms, memberships, fees). Clicking a thumbnail selects it below and
// opens the lightbox: the WHOLE rendered section, full width, uncropped
// (section heights vary and that is fine), with the description under it
// and click-through to the other slices.
export default function ConceptSlices({ slices, conceptName, sliceImages }: { slices: ConceptSlice[]; conceptName: string; sliceImages?: string[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const go = (next: number) => setIndex(((next % slices.length) + slices.length) % slices.length);
  const s = slices[index];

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
      <button onClick={(e) => { e.stopPropagation(); go(index - 1); }} aria-label="Previous section" className={`flex ${large ? "h-10 w-10" : "h-8 w-8"} items-center justify-center rounded-full border border-foreground/20 text-foreground hover:border-foreground/40 transition-colors`}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button onClick={(e) => { e.stopPropagation(); go(index + 1); }} aria-label="Next section" className={`flex ${large ? "h-10 w-10" : "h-8 w-8"} items-center justify-center rounded-full border border-foreground/20 text-foreground hover:border-foreground/40 transition-colors`}>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );

  const detail = (large: boolean) => (
    <>
      <p className={`font-mono ${large ? "text-xs" : "text-[11px]"} tracking-widest uppercase text-orange`}>{s.label}</p>
      <h4 className={`mt-2 font-display ${large ? "text-3xl" : "text-xl"} font-semibold`}>{s.title}</h4>
      <p className={`mt-2 ${large ? "text-base md:text-lg" : ""} leading-relaxed text-foreground/85`}>{s.body}</p>
      <ul className={`mt-4 ${large ? "space-y-4" : "space-y-3"}`}>
        {s.points.map((pt) => (
          <li key={pt} className="flex gap-3 leading-relaxed text-foreground/85">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            {pt}
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <div>
      {/* Square thumbnail strip, horizontally scrollable */}
      <div className="flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label={`${conceptName} sections`}>
        {slices.map((sl, i) => (
          <button key={sl.title} role="tab" aria-selected={i === index} onClick={() => { setIndex(i); setOpen(true); }} className="group w-36 shrink-0 text-left md:w-44" title={`${sl.title} — click to expand`}>
            {sliceImages && sliceImages[i] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sliceImages[i]} alt={sl.title} className={`aspect-square w-full rounded-lg object-cover transition-all ${i === index ? "ring-2 ring-orange" : "opacity-80 group-hover:opacity-100"}`} />
            ) : (
              <span className="block aspect-square w-full rounded-lg bg-foreground/10" />
            )}
            <span className={`mt-2 block font-mono text-[10px] tracking-widest uppercase ${i === index ? "text-orange" : "text-muted-foreground"}`}>{sl.label}</span>
          </button>
        ))}
      </div>

      {/* Selected slice, described on the page */}
      <div className="mt-6 flex items-start justify-between gap-4">
        <div>{detail(false)}</div>
        {navButtons(false)}
      </div>
      <p className="mt-4 font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
        {index + 1} / {slices.length} · Click a square above to see the whole section ⤢
      </p>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={`${conceptName} expanded view`}>
          <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-foreground/15 bg-background p-6 shadow-2xl md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
                {conceptName} · {index + 1} / {slices.length}
              </p>
              <div className="flex items-center gap-2">
                {navButtons(true)}
                <button onClick={() => setOpen(false)} aria-label="Close expanded view" className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 text-foreground hover:border-foreground/40 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            {sliceImages && sliceImages[index] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sliceImages[index]} alt={`${s.title} at ${conceptName}, full section`} className="mt-6 w-full h-auto max-h-[68vh] object-contain rounded-lg" />
            )}
            <div className="mt-6">{detail(true)}</div>
            <div className="mt-8 flex items-center gap-1.5">
              {slices.map((sl, i) => (
                <button key={sl.title} onClick={() => go(i)} aria-label={`Go to ${sl.title}`} className={`rounded-full transition-all duration-300 ${i === index ? "w-7 h-1.5 bg-orange" : "w-1.5 h-1.5 bg-foreground/20 hover:bg-foreground/40"}`} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
