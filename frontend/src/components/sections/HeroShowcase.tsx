"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
        className="relative h-screen min-h-[620px] max-h-[960px] w-full overflow-hidden border-b border-[#D8C19A]/15 bg-[#08251D]"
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

      {/* Full-Bleed Architectural Forest Luxe Bento Showcase (edge-to-edge outside container) */}
      <section
        aria-label="Signature Fragrance Bento Showcase"
        className="w-full bg-[#08251D] pt-16 lg:pt-20"
      >
        <div className="mx-auto mb-8 flex max-w-[1440px] flex-col justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-10 lg:px-14">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#B78B45]">
              The Debut House Pair
            </p>
            <h2 className="mt-2 text-2xl font-semibold uppercase tracking-[0.2em] text-[#D8C19A] sm:text-3xl">
              Crafted for Contrast
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8C19A]/85 transition-colors hover:text-[#B78B45]"
          >
            <span>View Full Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>

        {/* Full-Viewport-Width Bento Grid */}
        <div className="grid w-full grid-cols-1 gap-[1px] border-y border-[#D8C19A]/15 bg-[#D8C19A]/15 lg:grid-cols-12">
          {/* Bento Tile 1 (6 Cols Full-Bleed): Midnight Coast Basalt Still-Life */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group relative min-h-[420px] overflow-hidden bg-[#08251D] sm:min-h-[480px] lg:col-span-6 lg:min-h-[540px]"
          >
            <Image
              src="/images/hero/noere-midnight-coast-emerald.jpg"
              alt="Male model holding NOÉRÉ Midnight Coast Extrait de Parfum bottle"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[72%_18%] mix-blend-lighten transition-transform duration-1000 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08251D]/92 via-[#08251D]/20 to-transparent"
            />
            <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-10 lg:p-12">
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B78B45]">
                01 · For Him · 50 ML Extrait
              </p>
              <h3 className="mt-2 text-2xl font-semibold uppercase tracking-[0.18em] text-[#FAF5EA] sm:text-3xl">
                Midnight Coast
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#D8C19A]/85">
                Sea salt mist, black bergamot, and smoked coastal driftwood—cool
                mineral authority bottled in smoked obsidian.
              </p>
              <Link
                href="/collections?scent=midnight-coast"
                className="mt-5 inline-flex w-fit items-center gap-2 border-b border-[#B78B45] pb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8C19A] transition-colors hover:text-[#FAF5EA]"
              >
                <span>Shop Midnight Coast</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </motion.article>

          {/* Bento Tile 2 (6 Cols Full-Bleed): Rosé Veil Botanical Still-Life */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative min-h-[420px] overflow-hidden bg-[#08251D] sm:min-h-[480px] lg:col-span-6 lg:min-h-[540px]"
          >
            <Image
              src="/images/hero/noere-rose-veil-emerald.jpg"
              alt="Female model holding NOÉRÉ Rosé Veil Extrait de Parfum bottle"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[68%_15%] mix-blend-lighten transition-transform duration-1000 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08251D]/92 via-[#08251D]/20 to-transparent"
            />
            <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-10 lg:p-12">
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B78B45]">
                02 · For Her · 50 ML Extrait
              </p>
              <h3 className="mt-2 text-2xl font-semibold uppercase tracking-[0.18em] text-[#FAF5EA] sm:text-3xl">
                Rosé Veil
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#D8C19A]/85">
                Damask rose petals veiled in pink pepper and orris butter—soft
                skin warmth inside frosted champagne glass.
              </p>
              <Link
                href="/collections?scent=rose-veil"
                className="mt-5 inline-flex w-fit items-center gap-2 border-b border-[#B78B45] pb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8C19A] transition-colors hover:text-[#FAF5EA]"
              >
                <span>Shop Rosé Veil</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </motion.article>

          {/* Bento Tile 3 (5 Cols): Atelier Maceration & Craft */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between bg-[#123B2C] p-8 sm:p-10 lg:col-span-5 lg:p-12"
          >
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B78B45]">
                House Discipline
              </p>
              <h3 className="mt-3 text-xl font-semibold uppercase leading-snug tracking-[0.16em] text-[#D8C19A] sm:text-2xl">
                32% Pure Extrait Concentration
              </h3>
              <p className="mt-4 text-xs leading-relaxed text-[#D8C19A]/75">
                Every NOÉRÉ flacon is macerated for twelve weeks in small batches
                so top citrus brighteners settle seamlessly into aged woods and
                natural resins.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#D8C19A]/15 pt-5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8C19A]/70">
                Code: <strong className="text-[#B78B45]">MIDROSE10</strong>
              </span>
              <Link
                href="/blog"
                className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8C19A] transition-colors hover:text-[#B78B45]"
              >
                Read Journal
              </Link>
            </div>
          </motion.article>

          {/* Bento Tile 4 (7 Cols Full-Bleed): Bespoke Bottle Architecture Duo */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative min-h-[300px] overflow-hidden bg-[#08251D] lg:col-span-7"
          >
            <Image
              src="/images/hero/noere-duo-emerald.jpg"
              alt="NOÉRÉ bespoke fluted bottle duo"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[75%_50%] mix-blend-lighten transition-transform duration-1000 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#08251D] via-[#08251D]/70 to-transparent"
            />
            <div className="relative z-10 flex h-full max-w-md flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B78B45]">
                Architectural Flacons
              </p>
              <h3 className="mt-2 text-xl font-semibold uppercase tracking-[0.16em] text-[#FAF5EA] sm:text-2xl">
                The Midnight &amp; Rosé Set
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D8C19A]/78">
                Chamfered crystal shoulders, vertical fluting, and brushed metal
                collars designed to anchor your daily ritual.
              </p>
              <Link
                href="/gallery"
                className="noere-btn-wipe noere-btn-beige mt-6 inline-flex w-fit items-center gap-2 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
              >
                <span>Explore Gallery</span>
              </Link>
            </div>
          </motion.article>
        </div>
      </section>
    </div>
  );
}
