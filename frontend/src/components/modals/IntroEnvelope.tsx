"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useIntro } from "@/components/providers/IntroProvider";

type IntroPhase = "locked" | "reading" | "exiting";

const JOURNEY_LINES = [
  {
    text: "Born of midnight tides and damask dawn.",
    startSec: 0,
    endSec: 2.85,
  },
  {
    text: "Welcome to Maison Noéré — for every vision of you.",
    startSec: 2.85,
    endSec: 6.2,
  },
];

export function IntroEnvelope() {
  const { introOpen, completeIntro } = useIntro();
  const [phase, setPhase] = useState<IntroPhase>("locked");
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const finishIntro = useCallback(() => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setPhase("exiting");
    window.setTimeout(() => {
      completeIntro();
    }, 650);
  }, [completeIntro]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleOpenSeal = () => {
    if (phase !== "locked") return;
    setPhase("reading");
    setActiveLineIdx(0);

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.muted = muted;
      audio.play().catch(() => {
        // Fallback timer below guarantees completion even if audio is blocked
      });
    }

    // Safety fallback if audio ends early/late or fails to play
    fallbackTimerRef.current = window.setTimeout(() => {
      finishIntro();
    }, 6400);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const t = audio.currentTime;
    const idx = JOURNEY_LINES.findIndex(
      (line) => t >= line.startSec && t < line.endSec
    );
    if (idx !== -1) {
      setActiveLineIdx(idx);
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audioRef.current) {
      audioRef.current.muted = next;
    }
  };

  const doorsOpen = phase === "reading" || phase === "exiting";

  return (
    <AnimatePresence>
      {introOpen && (
        <motion.div
          key="noere-vault-intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "exiting" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="NOÉRÉ House Introduction"
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#08251D] select-none"
        >
          {/* Voiceover Audio Element */}
          <audio
            ref={audioRef}
            src="/audio/noere-journey.mp3"
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={finishIntro}
          />

          {/* Layer 1: Aged Burned-Edge Vintage Parchment Letter Revealed Behind Doors */}
          <div className="relative z-10 flex w-full max-w-[780px] flex-col items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={
                doorsOpen
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.92, y: 18 }
              }
              transition={{
                duration: 1.05,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-full"
            >
              {/* Photorealistic Burned-Edge Parchment Sheet */}
              <div className="relative mx-auto aspect-[1040/680] w-full">
                <Image
                  src="/images/intro/noere-aged-parchment.png"
                  alt="Aged burned-edge parchment letter from Maison NOÉRÉ"
                  fill
                  priority
                  sizes="(min-width: 768px) 780px, 95vw"
                  className="object-contain"
                />

                {/* Journey Typography Printed on the Parchment */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-10 py-8 text-center sm:px-20 sm:py-12">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-[#5C4123] sm:text-[10px]">
                    Maison NOÉRÉ · Our Story
                  </p>

                  <div className="my-3 h-[1px] w-16 bg-[#5C4123]/40 sm:my-4" />

                  <div className="max-w-lg space-y-2.5 sm:space-y-3">
                    {JOURNEY_LINES.map((line, idx) => {
                      const active = doorsOpen && idx === activeLineIdx;
                      return (
                        <p
                          key={line.text}
                          className={`text-sm font-medium leading-relaxed tracking-[0.06em] transition-all duration-500 sm:text-lg ${
                            active
                              ? "text-[#140D06] opacity-100"
                              : "text-[#3B2816]/65 opacity-75"
                          }`}
                        >
                          {line.text}
                        </p>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#5C4123] sm:mt-6 sm:text-[10px]">
                    <span>Midnight Coast</span>
                    <span>·</span>
                    <span>Rosé Veil</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enter / Skip Controls Below Parchment */}
            {doorsOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-4 flex items-center gap-6"
              >
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute voiceover" : "Mute voiceover"}
                  className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D8C19A]/75 transition-colors hover:text-[#FAF5EA]"
                >
                  {muted ? (
                    <VolumeX className="h-3.5 w-3.5" strokeWidth={1.6} />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#B78B45]" strokeWidth={1.6} />
                  )}
                  <span>{muted ? "Muted" : "Voice On"}</span>
                </button>

                <button
                  type="button"
                  onClick={finishIntro}
                  className="noere-btn-wipe noere-btn-beige inline-flex items-center justify-center px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.24em]"
                >
                  <span>Enter Boutique</span>
                </button>
              </motion.div>
            )}
          </div>

          {/* Layer 2: Full-Screen Twin Forest Luxe Parting Doors (100% edge-to-edge) */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: doorsOpen ? "-102%" : "0%" }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 left-0 z-30 w-1/2 border-r border-[#B78B45]/45 bg-gradient-to-l from-[#123B2C] via-[#0A2B21] to-[#08251D] shadow-[20px_0_60px_rgba(0,0,0,0.55)]"
          />
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: doorsOpen ? "102%" : "0%" }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 right-0 z-30 w-1/2 border-l border-[#B78B45]/45 bg-gradient-to-r from-[#123B2C] via-[#0A2B21] to-[#08251D] shadow-[-20px_0_60px_rgba(0,0,0,0.55)]"
          />

          {/* Layer 3: Real Embossed Gold Coin Seal with Original NOÉRÉ Logo */}
          <AnimatePresence>
            {phase === "locked" && (
              <motion.div
                key="coin-seal-lock"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72, rotateY: 90 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-40 flex flex-col items-center justify-center px-4"
              >
                <motion.button
                  type="button"
                  onClick={handleOpenSeal}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  aria-label="Tap gold NOÉRÉ seal to open and listen"
                  className="group relative flex h-40 w-40 cursor-pointer items-center justify-center rounded-full focus:outline-none sm:h-48 sm:w-48"
                >
                  <Image
                    src="/images/intro/noere-coin-seal.png"
                    alt="NOÉRÉ Embossed Gold Medallion Seal"
                    width={640}
                    height={640}
                    priority
                    className="h-full w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                  />
                </motion.button>

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#D8C19A] sm:text-[11px]">
                  Touch Seal to Unveil
                </p>

                <button
                  type="button"
                  onClick={finishIntro}
                  className="mt-8 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D8C19A]/60 transition-colors hover:text-[#FAF5EA]"
                >
                  Skip Intro →
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
