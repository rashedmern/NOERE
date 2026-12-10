"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MARQUEE_TEXT } from "@/constants/navigation";

const REPEAT_COUNT = 8;

function MarqueeSequence({ prefix }: { prefix: string }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={prefix === "dup"}>
      {Array.from({ length: REPEAT_COUNT }).map((_, index) => (
        <span
          key={`${prefix}-${index}`}
          className="inline-flex items-center gap-6 px-5 text-[10px] font-medium uppercase leading-none tracking-[0.34em] text-[#D8C19A] sm:text-[11px]"
        >
          <span>{MARQUEE_TEXT}</span>
          <span
            className="inline-block h-1.5 w-1.5 rotate-45 bg-[#B78B45]"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Top announcement marquee bar inspired by corvien.com in Forest Luxe.
 * Infinitely scrolls horizontally and pauses smoothly when hovered/pointed.
 */
export function TopMarqueeBar() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Brand philosophy announcement"
      className="noere-marquee-container relative z-50 w-full cursor-pointer overflow-hidden border-b border-[#B78B45]/30 bg-[#123B2C] py-2.5 text-[#D8C19A] transition-colors duration-300 hover:bg-[#0e3024]"
    >
      <div
        className="noere-marquee-track"
        style={{
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        <MarqueeSequence prefix="primary" />
        <MarqueeSequence prefix="dup" />
      </div>
    </motion.div>
  );
}
