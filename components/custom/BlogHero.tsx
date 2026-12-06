import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

export default function BlogHero() {
  return (
    <section className="relative overflow-hidden border-b border-[hsl(var(--border-subtle))]">
      <div className="dot-grid" />
      <div className="grain-overlay" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-3">
            <span className="h-px w-10 bg-orange" aria-hidden="true" />
            <span>Blog</span>
          </p>
          <h1 style={serif} className="text-3xl md:text-5xl font-semibold leading-tight">
            Agentic engineering, security, and the boring work that matters.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            What broke, why, and what to check on Monday.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/blog/blog-index-hero.webp"
          alt="A desk with a hand-drawn systems architecture sketch, a leather briefcase secured by a four-digit combination lock, and a key-fob token."
          width={1200}
          height={800}
          className="w-full h-auto rounded-none border border-foreground/10"
        />
      </div>
    </section>
  );
}
