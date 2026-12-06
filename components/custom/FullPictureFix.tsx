import Link from "next/link";
import { Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";

import { ParallaxImage } from "@/components/custom/PresenceFx";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

type FullPictureFixProps = {
  title: string;
  ctaLabel?: string;
  children: ReactNode;
};

export default function FullPictureFix({
  title,
  ctaLabel = "Book a free discovery call",
  children,
}: FullPictureFixProps) {
  return (
    <div className="mt-32 grid overflow-hidden rounded-none border border-foreground/10 bg-background md:grid-cols-2">
      <div className="p-10 md:p-14">
        <h2 style={serif} className="text-xl font-semibold">{title}</h2>
        <div className="mt-4 space-y-4 text-foreground/80">{children}</div>
        <Link
          href="/book"
          className="mt-6 inline-flex items-center justify-center rounded-none bg-primary px-5 py-2.5 font-mono text-xs font-medium tracking-widest uppercase text-primary-foreground transition hover:opacity-85"
        >
          {ctaLabel}
        </Link>
      </div>
      <ParallaxImage
        bare
        src="/images/book-hero.webp"
        alt="Two men at a table looking over charts on a laptop together"
        className="h-64 md:h-auto"
      />
    </div>
  );
}
