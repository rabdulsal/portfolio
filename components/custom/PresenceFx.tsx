"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * Scrollcraft pieces for /presence, restrained tier: transform and opacity
 * only, no scroll-jacking, and every effect stands down when the visitor
 * prefers reduced motion. Reveals use whileInView with a plain render
 * underneath, so content is never trapped invisible.
 */

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  end,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!inView) {
      node.textContent = (0).toFixed(decimals) + suffix;
      return;
    }
    if (reduce) {
      node.textContent = end.toFixed(decimals) + suffix;
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = (end * eased).toFixed(decimals) + suffix;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, decimals, suffix, reduce]);

  return (
    <span ref={ref} className={className}>
      {end.toFixed(decimals) + suffix}
    </span>
  );
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  bare = false,
}: {
  src: string;
  alt: string;
  className?: string;
  // bare: no border of its own — for cells inside a card that already
  // carries the border (the /book why-me photo).
  bare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${bare ? "" : "rounded-none border border-foreground/10"} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={reduce ? undefined : { y }}
        className="absolute inset-0 h-[112%] w-full object-cover object-center will-change-transform"
      />
    </div>
  );
}

// The scanner: a short band of light travelling a hairline, the same
// language as the beam ring on the demo card. Transform only.
export function ScanBar() {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="relative h-px w-full overflow-hidden bg-foreground/10"
    >
      {reduce ? (
        <div className="absolute inset-y-0 left-0 w-1/3 bg-orange" />
      ) : (
        <motion.div
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-orange to-transparent"
          animate={{ x: ["-100%", "320%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}

export function BeamFrame({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative rounded-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-foreground/10" />
        {reduce ? null : (
          <motion.div
            className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_260deg,rgba(249,115,22,0.55)_305deg,rgba(255,176,102,0.95)_335deg,transparent_360deg)]"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
      <div className="relative m-px bg-background p-6 md:p-8">{children}</div>
    </div>
  );
}
