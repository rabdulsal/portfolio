import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };
import Link from "next/link";

// DROP-IN CHECK: confirm "@/components/custom/surfaces" exports Panel with this name in the Mac repo.
import { WavesBackdrop } from "@/components/custom/surfaces";
import BlogShell from "@/components/custom/BlogShell";
import { Reveal, ParallaxImage } from "@/components/custom/PresenceFx";
import FullPictureFix from "@/components/custom/FullPictureFix";

import MissedCallLeakCalculator from "./MissedCallLeakCalculator";

export const metadata: Metadata = {
  title: "Missed-Call Leak Calculator — Salaam Solutions",
  description:
    "See what unanswered calls cost your practice each month. Run the free calculator, then get the full breakdown.",
};

export default function MissedCallLeakPage() {
  return (
    <BlogShell>
      <WavesBackdrop image="/images/aeo-circles.jpg" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20 sm:py-32">
      <Link
        href="/tools"
        className="font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground transition-colors hover:text-foreground"
      >
        &larr; All tools
      </Link>

      <Reveal>
        <ParallaxImage
          src="/images/tools-abstract-missed-call.jpg"
          alt="A frosted glass telephone handset over broken rings of teal, gold, and orange glass"
          className="mt-6 h-[300px]"
        />
      </Reveal>

      <h1 style={serif} className="mt-12 text-3xl font-semibold sm:text-4xl">
        What are your missed calls worth?
      </h1>

      <Reveal>
        <div className="mt-20">
          <MissedCallLeakCalculator />
        </div>
      </Reveal>

      <Reveal>
      <FullPictureFix title="What happens next">
              <p>The full breakdown comes from me by email. It shows the pattern behind your number.</p>
              <p>
                The fix conversation happens on a free discovery call. We talk
                through what your front desk needs. You leave with one clear first
                step.
              </p>
      </FullPictureFix>
      </Reveal>
      </main>
    </BlogShell>
  );
}
