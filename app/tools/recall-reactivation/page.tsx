import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };
import Link from "next/link";

import RecallReactivationCalculator from "./RecallReactivationCalculator";
// DROP-IN CHECK: confirm Card from "@/components/custom/surfaces" accepts children and className.
import { WavesBackdrop } from "@/components/custom/surfaces";
import BlogShell from "@/components/custom/BlogShell";
import { Reveal, ParallaxImage } from "@/components/custom/PresenceFx";
import FullPictureFix from "@/components/custom/FullPictureFix";

export const metadata: Metadata = {
  title: "Recall & Reactivation Calculator — Salaam Solutions",
  description:
    "See how many of your patients or clients are due back and unbooked, and what bringing them back is worth to your practice.",
};

export default function RecallReactivationPage() {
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
          src="/images/tools-abstract-recall.jpg"
          alt="A stack of frosted glass file cards circled by a gold arrow"
          className="mt-6 h-[300px]"
        />
      </Reveal>

      <h1 style={serif} className="mt-12 text-3xl font-semibold leading-tight sm:text-4xl">
        How many of your patients are due back — and unbooked?
      </h1>

      <Reveal>
        <div className="mt-20">
          <RecallReactivationCalculator />
        </div>
      </Reveal>

      <Reveal>
      <FullPictureFix title="The full picture, and the fix" ctaLabel="Book a discovery call">
          <p>
            Your headline number is above. The full breakdown comes from me by email.
            It shows where your overdue patients or clients are most likely
            sitting, and who is most likely to come back first.
          </p>
          <p>
            The fix is a recall rhythm that works the file so the front desk
            doesn&rsquo;t have to. No one at the desk has to find the time. No
            one has to work from memory.
          </p>
          <p>That rhythm is the discovery-call conversation.</p>
      </FullPictureFix>
      </Reveal>
      </main>
    </BlogShell>
  );
}
