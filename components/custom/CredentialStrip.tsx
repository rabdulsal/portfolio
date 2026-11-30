"use client";

const ITEMS = [
  "DENTAL PRACTICES",
  "MED SPAS",
  "LAW PRACTICES",
  "THERAPY PRACTICES",
  "CHIROPRACTIC OFFICES",
  "PHILADELPHIA · SOUTH JERSEY",
];

export default function CredentialStrip() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden bg-orange py-3 border-y border-orange/20">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-xs font-medium text-background/90 tracking-widest uppercase px-6 shrink-0 flex items-center gap-6"
          >
            {item}
            <span className="text-background/40 text-[10px]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
