import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

// The Web Presence Assessment as a plum book, built in code so there
// is no photo background: sunken search pill and answer box on the
// cover, the four checks, Rashad's name at the foot. First built on
// /services (2026-12-05); this is the shared copy — /services still
// carries its original inline version, to be consolidated onto this
// component in a later pass.
export default function AssessmentBook() {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-md rotate-[-2deg] rounded-md bg-gradient-to-br from-[#5b2340] via-[#46203a] to-[#2c1424] p-7 text-[#f5ead9] shadow-2xl md:p-9">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-3.5 w-px bg-white/20"
      />
      <p className="font-mono text-[10px] tracking-widest text-[#e8c37a] uppercase">
        Free Web Presence Assessment
      </p>
      <p style={serif} className="mt-3 text-3xl leading-tight font-bold md:text-4xl">
        Web Presence Assessment
      </p>
      <p className="mt-3 text-sm leading-relaxed text-[#f5ead9]/75">
        How your business shows up on Google, and what AI says when customers
        ask. Your SEO and AEO, checked together.
      </p>
      <div className="mt-6 flex items-center gap-1.5 rounded-full bg-[#3a1a2c] px-4 py-2.5 text-[#f5ead9] shadow-[inset_0_2px_8px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.07)]">
        <span className="text-xs">best dentist in Philadelphia</span>
      </div>
      <div className="mt-4 rounded-md bg-[#3a1a2c] p-3.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.55),inset_0_-1px_0_rgba(255,255,255,0.07)]">
        <p className="text-[11px] text-[#f5ead9]/55">
          The AI answers with names. One of them:
        </p>
        <p className="mt-0.5 text-sm font-semibold text-[#f5ead9]">
          Brightpath Dental · Voorhees
        </p>
      </div>
      <div className="mt-6 space-y-2.5">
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
            <span className="text-xs text-[#f5ead9]/85">{title}</span>
          </div>
        ))}
      </div>
      <p className="absolute bottom-7 left-7 font-mono text-[10px] tracking-widest text-[#f5ead9]/60 uppercase md:left-9">
        Rashad Salaam
      </p>
    </div>
  );
}
