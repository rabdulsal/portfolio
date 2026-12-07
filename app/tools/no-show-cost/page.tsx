import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };
import Link from "next/link";

// DROP-IN CHECK: confirm the default export and file location of the client calculator component in the Mac repo.
import NoShowCostCalculator from "./NoShowCostCalculator";
// DROP-IN CHECK: confirm `Panel` is a named export of "@/components/custom/surfaces" and that it accepts `children` and `className` in the Mac repo.
import { WavesBackdrop } from "@/components/custom/surfaces";
import BlogShell from "@/components/custom/BlogShell";
import { Reveal, ParallaxImage } from "@/components/custom/PresenceFx";
import FullPictureFix from "@/components/custom/FullPictureFix";

export const metadata: Metadata = {
  title: "No-Show Cost Calculator — Salaam Solutions",
  description:
    "Add up what no-shows and late cancellations cost your practice each month. Empty appointments. Held hours. Real dollars, on your own numbers.",
};

export default function NoShowCostPage() {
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
          src="/images/tools-empty-dental-chair.jpg"
          alt="An empty dental chair in a warm, quiet operatory"
          className="mt-6 h-[300px]"
        />
      </Reveal>

      <h1 style={serif} className="mt-12 text-3xl font-semibold sm:text-4xl">
        What do your empty chairs cost?
      </h1>

      <Reveal>
        <div className="mt-20">
          <NoShowCostCalculator />
        </div>
      </Reveal>

      <Reveal>
      <FullPictureFix title="The full picture, and the fix">
          <p>I go through your numbers myself and send the full breakdown by email.</p>
          <p>It puts the month and the year side by side.</p>
          <p>
            The fix is the discovery-call conversation. Reminders that land.
            Confirmations that get answered. A waitlist that fills gaps
            before they sit empty.
          </p>
          <p>Small changes. Real chairs filled.</p>
      </FullPictureFix>
      </Reveal>
      </main>
    </BlogShell>
  );
}
