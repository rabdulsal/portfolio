"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STATS = [
  { value: "39.4%", label: "of US desktop searches now carry an AI Overview" },
  { value: "68%", label: "of searches end without a single click" },
  { value: "97%", label: "of customers read reviews before they choose" },
  { value: "45%", label: "now ask an AI tool for local recommendations" },
];

// One stat at a time, big and horizontal, fading out as the next fades in.
// No boxes: the stat sits on the page, with small pill indicators below
// (same pattern as the homepage project carousel). Pauses on hover.
export default function AeoStats() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % STATS.length), 3500);
    return () => clearInterval(t);
  }, [paused]);

  const s = STATS[index];

  return (
    <div
      className="mb-10 py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex min-h-36 items-center justify-center sm:min-h-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-5 sm:text-left"
          >
            <span className="font-display text-6xl font-bold leading-none text-orange tabular-nums md:text-7xl">
              {s.value}
            </span>
            <span className="max-w-xs text-base leading-snug text-muted-foreground">
              {s.label}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-5 flex items-center justify-center gap-1.5">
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
