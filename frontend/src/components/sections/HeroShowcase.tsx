"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  title: string;
  italicSubtitle: string;
  eyebrowNote: string;
  layout: "showcase" | "editorial-left";
  shopHref: string;
  exploreHref: string;
}

const SLIDE_INTERVAL_MS = 5000;

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "duo-showcase",
    image: "/images/hero/noere-duo-emerald.jpg",
    alt: "NOÉRÉ Midnight Coast and Rosé Veil Extrait de Parfum bottles on dark slate",
    title: "MIDNIGHT COAST",
    italicSubtitle: "& Rosé Veil",
    eyebrowNote: "Extrait de Parfum · Original Launch",
    layout: "showcase",
    shopHref: "/collections",
    exploreHref: "/gallery",
  },
  {
    id: "midnight-coast-basalt",
    image: "/images/hero/noere-midnight-coast-basalt.jpg",
    alt: "NOÉRÉ Midnight Coast Extrait de Parfum framed by sculpted volcanic basalt rocks",
    title: "MIDNIGHT COAST",
    italicSubtitle: "Extrait de Parfum — For Him",
    eyebrowNote: "Sea Salt · Black Bergamot · Smoked Driftwood",
    layout: "editorial-left",
    shopHref: "/collections?scent=midnight-coast",
    exploreHref: "/gallery?scent=midnight-coast",
  },
  {
    id: "rose-veil-botanical",
    image: "/images/hero/noere-rose-veil-botanical.jpg",
    alt: "NOÉRÉ Rosé Veil Extrait de Parfum surrounded by ivory florals and emerald forest",
    title: "ROSÉ VEIL",
    italicSubtitle: "Extrait de Parfum — For Her",
    eyebrowNote: "Damask Rose · Pink Pepper · Orris Butter",
    layout: "editorial-left",
    shopHref: "/collections?scent=rose-veil",
    exploreHref: "/gallery?scent=rose-veil",
  },
];

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);

  const activeSlide = HERO_SLIDES[activeIndex];
  const isShowcase = activeSlide.layout === "showcase";

  // Slow, rhythmic auto-rotation: each image displays for 5 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  // Subtle GSAP ScrollTrigger depth on scroll
  useEffect(() => {
    registerGsapPlugins();
    const ctx = gsap.context(() => {
      if (mediaWrapRef.current && sectionRef.current) {
        gsap.to(mediaWrapRef.current, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative overflow-hidden bg-[#08251D]">
      {/* Full-Viewport Campaign Hero Carousel extending behind transparent navbar */}
      <section
        ref={sectionRef}
        aria-label="NOÉRÉ Featured Campaign"
        className="relative h-screen min-h-[620px] max-h-[960px] w-full overflow-hidden bg-[#08251D]"
      >
        {/* Preloaded Full-Bleed Edge-to-Edge Slides with Smooth 1.65s Crossfade & Subtle Settle */}
        <div ref={mediaWrapRef} className="absolute inset-0 bg-[#08251D]">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.025,
                }}
                transition={{
                  opacity: { duration: 1.65, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 5.4, ease: "easeOut" },
                }}
                style={{ zIndex: isActive ? 2 : 1 }}
                className="pointer-events-none absolute inset-0 bg-[#08251D]"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-[center_45%] mix-blend-lighten"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Seamless Green Atmospheric Top, Bottom-Left & Bottom Layers (no glass, no hard line) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-[48%] bg-gradient-to-b from-[#08251D]/92 via-[#123B2C]/40 via-40% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-[#08251D]/72 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#08251D]/88 via-transparent to-transparent"
        />

        {/* Foreground Haute Parfumerie Typography + Dynamic Button Position */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-8 pt-28 sm:px-10 sm:pb-10 lg:px-14 lg:pb-12">
          <AnimatePresence mode="wait">
            {isShowcase ? (
              /* Slide 1 (Duo Showcase): Cinzel engraved capitals + Cormorant italic + centered bottom buttons */
              <motion.div
                key="showcase-overlay"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between pt-14 sm:pt-20"
              >
                <div className="my-auto max-w-xl">
                  <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#B78B45] sm:text-[11px]">
                    Maison NOÉRÉ · Debut Collection
                  </p>
                  <h1 className="mt-4 text-3xl font-semibold uppercase leading-[1.2] tracking-[0.22em] text-[#FAF5EA] sm:text-4xl lg:text-[46px]">
                    {activeSlide.title}
                    <span className="mt-1.5 block font-medium tracking-[0.22em] text-[#D8C19A]">
                      {activeSlide.italicSubtitle}
                    </span>
                  </h1>
                  <div className="my-5 h-[1px] w-14 bg-[#B78B45]/75" />
                  <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#D8C19A]/85 sm:text-xs">
                    {activeSlide.eyebrowNote}
                  </p>
                </div>

                {/* Centered Bottom Buttons on Initial Duo Showcase */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <Link
                    href={activeSlide.shopHref}
                    className="noere-btn-wipe noere-btn-beige inline-flex min-w-[152px] items-center justify-center px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.26em]"
                  >
                    <span>Shop Now</span>
                  </Link>
                  <Link
                    href={activeSlide.exploreHref}
                    className="noere-btn-wipe noere-btn-forest inline-flex min-w-[152px] items-center justify-center px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.26em]"
                  >
                    <span>Explore</span>
                  </Link>
                </div>
              </motion.div>
            ) : (
              /* Slides 2 & 3 (Male & Female Model Shoots): Title & Buttons Shift Smoothly to Bottom-Left */
              <motion.div
                key={`editorial-${activeSlide.id}`}
                initial={{ opacity: 0, x: -22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-lg pb-1 text-left"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#B78B45] sm:text-[11px]">
                  {activeSlide.eyebrowNote}
                </p>
                <h1 className="mt-3 text-3xl font-semibold uppercase tracking-[0.24em] text-[#FAF5EA] sm:text-4xl lg:text-[44px]">
                  {activeSlide.title}
                </h1>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.26em] text-[#D8C19A]/85 sm:text-sm">
                  {activeSlide.italicSubtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={activeSlide.shopHref}
                    className="noere-btn-wipe noere-btn-beige inline-flex min-w-[148px] items-center justify-center px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.26em]"
                  >
                    <span>Shop Now</span>
                  </Link>
                  <Link
                    href={activeSlide.exploreHref}
                    className="noere-btn-wipe noere-btn-forest inline-flex min-w-[148px] items-center justify-center px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.26em]"
                  >
                    <span>Explore</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
