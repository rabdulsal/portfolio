"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const serif = { fontFamily: `${playfair.style.fontFamily}, Georgia, serif` };

const STATS: {
  value: string;
  label: string;
  image: string;
  alt: string;
}[] = [
  {
    value: "39.4%",
    label: "of US desktop searches now carry an AI Overview",
    image: "/images/aeo-stat-profile.jpg",
    alt: "A practice owner completing her business profile on a laptop at her desk",
  },
  {
    value: "68%",
    label: "of searches end without a single click",
    image: "/images/aeo-stat-booking.jpg",
    alt: "A customer booking an appointment in one tap on a phone calendar",
  },
  {
    value: "97%",
    label: "of customers read reviews before they choose",
    image: "/images/aeo-stat-reviews.jpg",
    alt: "A patient leaving a review on his phone at the front desk while a staff member smiles",
  },
  {
    value: "45%",
    label: "now ask an AI tool for local recommendations",
    image: "/images/aeo-stat-citations.jpg",
    alt: "A practice owner comparing her business details across a laptop and a phone",
  },
];

// One stat at a time, fading out as the next fades in, with the AEO step
// image matched to the stat's subject beside it — sized like the image
// under the page heading (half the row, tall). Small pill indicators
// below (same pattern as the homepage project carousel). Pauses on hover.
// The section is deliberately roomy: tall padding and wide gaps, so the
// stat never feels cramped.
export default function AeoStats() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  // Image parallax: the photo drifts inside its frame as the section
  // crosses the viewport (the image is scaled up so the drift never
  // exposes an edge).
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % STATS.length), 3500);
    return () => clearInterval(t);
  }, [paused]);

  const s = STATS[index];

  return (
    <div
      ref={sectionRef}
      className="mb-16 pt-[6.5rem] pb-20 md:pt-[8.5rem] md:pb-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex min-h-[480px] items-center md:min-h-[420px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14"
          >
            <div className="relative min-h-80 overflow-hidden rounded-none border border-foreground/10 md:min-h-[420px]">
              <motion.img
                src={s.image}
                alt={s.alt}
                style={{ y: reduce ? 0 : imgY }}
                className="absolute inset-0 h-full w-full scale-[1.12] object-cover object-center"
              />
            </div>
            <div className="flex flex-col items-center gap-6 text-center md:items-start md:text-left">
              <span style={serif} className="text-7xl font-bold leading-none text-orange tabular-nums md:text-8xl lg:text-9xl">
                {s.value}
              </span>
              <span className="max-w-md text-lg leading-snug text-muted-foreground md:text-xl">
                {s.label}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-12 flex items-center justify-center gap-1.5 md:mt-16">
        {STATS.map((stat, i) => (
          <button
            key={stat.label}
            onClick={() => setIndex(i)}
            aria-label={`Show stat ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === index
                ? "w-5 h-1.5 bg-orange"
                : "w-1.5 h-1.5 bg-foreground/20 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
