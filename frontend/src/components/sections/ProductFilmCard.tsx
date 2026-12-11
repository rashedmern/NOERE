"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import {
  MUST_HAVE_PRODUCTS,
  type FragranceProduct,
} from "@/constants/fragrances";
import { useCart } from "@/components/providers/CartProvider";

type FilmCollectionKey = "midnight-coast" | "rose-veil" | "duo";

interface FilmScene {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  capImage?: string;
  mode: "bottle-ritual" | "full-bleed" | "tilted-atomizer" | "hand-spray";
  primaryProductId: string;
  primaryCtaLabel: string;
  secondaryProductId?: string;
  secondaryCtaLabel?: string;
  showNotes?: boolean;
  mistTint?: string;
}

const SCENE_DURATION_MS = 5400;
const FILM_EASE = [0.22, 1, 0.36, 1] as const;

const FILM_STORIES: Record<FilmCollectionKey, FilmScene[]> = {
  "midnight-coast": [
    {
      id: "mc-ritual",
      eyebrow: "01 / 03 · 50 ml Extrait de Parfum",
      title: "Midnight Coast",
      description:
        "Sculpted smoked obsidian glass with vertical fluting and brushed brass collar—32% pure extrait macerated for twelve weeks.",
      image: "/images/hero/noere-mc-bottle-nocap.png",
      capImage: "/images/hero/noere-mc-cap.png",
      imageAlt: "NOÉRÉ Midnight Coast 50 ml bottle on volcanic basalt",
      mode: "bottle-ritual",
      primaryProductId: "noere-midnight-coast-01",
      primaryCtaLabel: "Add 50 ml · $185",
      mistTint: "rgba(216, 193, 154, 0.34)",
    },
    {
      id: "mc-atomizer",
      eyebrow: "02 / 03 · 10 ml Travel Atomizer",
      title: "Carry the Night",
      description:
        "Order our fluted 10 ml obsidian travel atomizer solo or alongside the 50 ml flacon—engineered for effortless evening carry.",
      image: "/images/hero/noere-mc-atomizer.jpg",
      imageAlt: "NOÉRÉ Midnight Coast 10 ml fluted obsidian travel atomizer",
      mode: "tilted-atomizer",
      primaryProductId: "noere-mc-atomizer-06",
      primaryCtaLabel: "Order 10 ml Atomizer · $58",
      secondaryProductId: "noere-midnight-coast-01",
      secondaryCtaLabel: "Full 50 ml · $185",
      showNotes: true,
    },
    {
      id: "mc-spray",
      eyebrow: "03 / 03 · The Mist Ritual",
      title: "Cold Tide on Warm Skin",
      description:
        "One deliberate pulse-point mist releases crisp sea salt, black bergamot, and smoked driftwood from dusk until dawn.",
      image: "/images/hero/noere-mc-hand-4k.jpg",
      imageAlt: "Hand holding NOÉRÉ Midnight Coast flacon releasing fine mist",
      mode: "hand-spray",
      primaryProductId: "noere-midnight-coast-01",
      primaryCtaLabel: "Add 50 ml · $185",
      secondaryProductId: "noere-mc-atomizer-06",
      secondaryCtaLabel: "Order Atomizer · $58",
      mistTint: "rgba(216, 193, 154, 0.28)",
    },
  ],
  "rose-veil": [
    {
      id: "rv-ritual",
      eyebrow: "01 / 03 · 50 ml Extrait de Parfum",
      title: "Rosé Veil",
      description:
        "Warm frosted champagne-rose crystal crowned with an ivory fluted cap—velvet botanical extrait blended for quiet radiance.",
      image: "/images/hero/noere-rv-bottle-nocap.png",
      capImage: "/images/hero/noere-rv-cap.png",
      imageAlt: "NOÉRÉ Rosé Veil 50 ml frosted bottle among white florals",
      mode: "bottle-ritual",
      primaryProductId: "noere-rose-veil-02",
      primaryCtaLabel: "Add 50 ml · $190",
      mistTint: "rgba(244, 214, 196, 0.36)",
    },
    {
      id: "rv-atomizer",
      eyebrow: "02 / 03 · 10 ml Travel Atomizer",
      title: "Pocket Velvet Rose",
      description:
        "Slender frosted champagne glass sized for evening clutches—order the 10 ml atomizer solo or pair with the 75 ml Silk Mist.",
      image: "/images/hero/noere-rv-atomizer.jpg",
      imageAlt: "NOÉRÉ Rosé Veil 10 ml frosted travel atomizer",
      mode: "tilted-atomizer",
      primaryProductId: "noere-rv-atomizer-10",
      primaryCtaLabel: "Order 10 ml Atomizer · $60",
      secondaryProductId: "noere-rv-mist-09",
      secondaryCtaLabel: "Silk Mist 75 ml · $115",
      showNotes: true,
    },
    {
      id: "rv-spray",
      eyebrow: "03 / 03 · The Mist Ritual",
      title: "Luminous From First Light",
      description:
        "Mist softly across collarbones or hair for Damask rose, pink pepper, and orris silk that bloom with body warmth.",
      image: "/images/hero/noere-rv-hand-4k.jpg",
      imageAlt: "Hand holding NOÉRÉ Rosé Veil flacon releasing soft mist",
      mode: "hand-spray",
      primaryProductId: "noere-rose-veil-02",
      primaryCtaLabel: "Add 50 ml · $190",
      secondaryProductId: "noere-rv-atomizer-10",
      secondaryCtaLabel: "Order Atomizer · $60",
      mistTint: "rgba(244, 214, 196, 0.3)",
    },
  ],
  duo: [
    {
      id: "duo-bottles",
      eyebrow: "01 / 03 · The Contrasted Duo",
      title: "Midnight Coast × Rosé Veil",
      description:
        "Both flagship 50 ml extraits presented together—cool obsidian salt and warm Damask rose in architectural dialogue.",
      image: "/images/hero/noere-duo-showcase.jpg",
      imageAlt: "NOÉRÉ Midnight Coast and Rosé Veil duo bottles on dark slate",
      mode: "full-bleed",
      primaryProductId: "noere-duo-set-03",
      primaryCtaLabel: "Add Duo 2 × 50 ml · $345",
    },
    {
      id: "duo-atomizers",
      eyebrow: "02 / 03 · 2 × 5 ml Travel Pair",
      title: "Discovery Atomizers",
      description:
        "Begin with both fluted 5 ml travel atomizers—Midnight Coast and Rosé Veil side-by-side—to experience every vision.",
      image: "/images/hero/noere-atomizers-duo.jpg",
      imageAlt: "NOÉRÉ Midnight Coast and Rosé Veil 5 ml travel atomizers",
      mode: "tilted-atomizer",
      primaryProductId: "noere-discovery-coffret-04",
      primaryCtaLabel: "Order Atomizers · $48",
      secondaryProductId: "noere-duo-set-03",
      secondaryCtaLabel: "Full Duo · $345",
      showNotes: true,
    },
    {
      id: "duo-coffret",
      eyebrow: "03 / 03 · Matte Forest Coffret",
      title: "Him, Her & Presentation",
      description:
        "Wear independently for contrast, or gift both 5 ml travel flacons inside our brass-trimmed deep forest presentation box.",
      image: "/images/hero/noere-discovery-coffret-card.jpg",
      imageAlt: "NOÉRÉ Atelier Discovery Coffret presentation box",
      mode: "tilted-atomizer",
      primaryProductId: "noere-coffret-box-11",
      primaryCtaLabel: "Gift Coffret · $68",
      secondaryProductId: "noere-character-pairing-12",
      secondaryCtaLabel: "Extrait + Mist · $285",
    },
  ],
};

function findProduct(id?: string): FragranceProduct | undefined {
  if (!id) return undefined;
  return MUST_HAVE_PRODUCTS.find((item) => item.id === id);
}

export function ProductFilmCard({
  collection,
}: {
  collection: FilmCollectionKey;
}) {
  const { addItem } = useCart();
  const scenes = FILM_STORIES[collection];
  const [sceneIndex, setSceneIndex] = useState(0);
  const [ctaHovered, setCtaHovered] = useState(false);

  useEffect(() => {
    setSceneIndex(0);
    setCtaHovered(false);
  }, [collection]);

  useEffect(() => {
    if (ctaHovered) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % scenes.length);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [ctaHovered, scenes.length]);

  const activeScene = scenes[sceneIndex] ?? scenes[0];
  const primaryProduct = findProduct(activeScene.primaryProductId);
  const secondaryProduct = findProduct(activeScene.secondaryProductId);

  return (
    <div className="relative mt-10 w-full overflow-hidden rounded-t-2xl border-x border-t border-[#D8C19A]/18 border-b-0 bg-[#08251D]">
      {/* Large Hero-Style Animated Product Stage — Borderless Bottom Dissolve */}
      <div className="relative min-h-[560px] w-full sm:min-h-[620px] lg:h-[76vh] lg:max-h-[780px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${collection}-${activeScene.id}-visual`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: FILM_EASE }}
            className="absolute inset-0 overflow-hidden bg-[#08251D]"
          >
            {/* SCENE 1 (Midnight Coast & Rosé Veil): Bottle Pop-Up -> Cap Lift -> Double Spray -> Cap Close */}
            {activeScene.mode === "bottle-ritual" && (
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, ease: FILM_EASE }}
                className="flex h-full w-full items-center justify-center overflow-hidden will-change-transform"
              >
                {/* Exact 16:9 coordinate-locked box so Cap & Nozzle align pixel-for-pixel at all viewports */}
                <div className="relative aspect-[16/9] min-h-full min-w-full shrink-0">
                  <Image
                    src={activeScene.image}
                    alt={activeScene.imageAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />

                  {/* Animated Cap Layer: Rest -> Lifts Open -> Closes Back */}
                  {activeScene.capImage && (
                    <motion.div
                      initial={{ y: 0, rotate: 0 }}
                      animate={{
                        y: [0, 0, -64, -64, 0],
                        rotate: [0, 0, -2, -2, 0],
                      }}
                      transition={{
                        duration: 4.8,
                        times: [0, 0.16, 0.3, 0.74, 0.9],
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-0 origin-[50%_26%] will-change-transform"
                    >
                      <Image
                        src={activeScene.capImage}
                        alt=""
                        aria-hidden="true"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                      />
                    </motion.div>
                  )}

                  {/* Double Automatic Fragrance Mist Sprays from Nozzle (at x=49.5%, y=32%) */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 0, 0.95, 0.45, 0],
                      scale: [0.2, 0.2, 0.95, 1.35, 1.65],
                      x: [0, 0, -90, -170, -230],
                      y: [0, 0, -14, -26, -34],
                    }}
                    transition={{
                      duration: 4.8,
                      times: [0, 0.31, 0.42, 0.5, 0.58],
                      ease: "easeOut",
                    }}
                    style={{
                      background: `radial-gradient(ellipse at center, ${
                        activeScene.mistTint ?? "rgba(216,193,154,0.34)"
                      } 0%, rgba(255,255,255,0.08) 45%, transparent 72%)`,
                    }}
                    className="pointer-events-none absolute left-[35%] top-[23%] h-36 w-56 rounded-full blur-lg"
                  />
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 0, 0.95, 0.45, 0],
                      scale: [0.2, 0.2, 0.95, 1.35, 1.65],
                      x: [0, 0, -95, -180, -245],
                      y: [0, 0, -18, -32, -40],
                    }}
                    transition={{
                      duration: 4.8,
                      times: [0, 0.5, 0.6, 0.68, 0.76],
                      ease: "easeOut",
                    }}
                    style={{
                      background: `radial-gradient(ellipse at center, ${
                        activeScene.mistTint ?? "rgba(216,193,154,0.34)"
                      } 0%, rgba(255,255,255,0.08) 45%, transparent 72%)`,
                    }}
                    className="pointer-events-none absolute left-[35%] top-[22%] h-40 w-64 rounded-full blur-lg"
                  />
                </div>
              </motion.div>
            )}

            {/* SCENE 1 (Duo): Full-Bleed Duo Bottles */}
            {activeScene.mode === "full-bleed" && (
              <motion.div
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5.2, ease: "easeOut" }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={activeScene.image}
                  alt={activeScene.imageAlt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-[center_45%]"
                />
              </motion.div>
            )}

            {/* SCENE 2: Full Uncropped Tilted Atomizer / Bottle (100% visible bottom-to-top) */}
            {activeScene.mode === "tilted-atomizer" && (
              <div className="relative h-full w-full overflow-hidden bg-[#08251D]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_48%,rgba(18,59,44,0.78)_0%,rgba(8,37,29,0.98)_65%)]"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: -9, y: 24 }}
                  animate={{ opacity: 1, scale: 1, rotate: -4, y: 0 }}
                  transition={{ duration: 0.9, ease: FILM_EASE }}
                  className="absolute right-[2%] top-[5%] h-[86%] w-full will-change-transform md:right-[4%] md:w-[54%] lg:right-[6%] lg:w-[48%] [mask-image:radial-gradient(ellipse_78%_84%_at_50%_50%,black_58%,transparent_98%)]"
                >
                  <Image
                    src={activeScene.image}
                    alt={activeScene.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 48vw, 95vw"
                    className="object-contain object-center"
                  />
                </motion.div>
              </div>
            )}

            {/* SCENE 3: Crisp 4K Hand Mist Spray Ritual */}
            {activeScene.mode === "hand-spray" && (
              <div className="relative h-full w-full overflow-hidden bg-[#08251D]">
                <motion.div
                  initial={{ scale: 1.03, x: 14 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ duration: 4.8, ease: "easeOut" }}
                  className="absolute inset-y-0 right-0 w-full will-change-transform md:w-[74%] lg:w-[66%] [mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)]"
                >
                  <Image
                    src={activeScene.image}
                    alt={activeScene.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover object-[80%_48%]"
                  />
                </motion.div>

                {/* Fine Mist Plume */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.4, x: 40 }}
                  animate={{
                    opacity: [0, 0.95, 0.5, 0],
                    scale: [0.4, 1.1, 1.4, 1.6],
                    x: [40, -70, -155, -210],
                  }}
                  transition={{
                    duration: 2.9,
                    delay: 0.35,
                    ease: "easeOut",
                  }}
                  style={{
                    background: `radial-gradient(ellipse at center, ${
                      activeScene.mistTint ?? "rgba(216,193,154,0.28)"
                    } 0%, rgba(255,255,255,0.06) 44%, transparent 74%)`,
                  }}
                  className="pointer-events-none absolute right-[24%] top-[16%] h-48 w-80 rounded-full blur-xl sm:right-[22%] sm:h-60 sm:w-[420px]"
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Left Scrim for Crisp Text Contrast + Seamless Borderless Bottom Dissolve into #08251D */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-[#08251D]/95 via-[#08251D]/65 to-transparent lg:via-[#08251D]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-36 bg-gradient-to-t from-[#08251D] via-[#08251D]/82 to-transparent"
        />

        {/* Foreground Animated Story & Action Controls */}
        <div className="relative z-10 flex h-full min-h-[560px] flex-col justify-between p-6 sm:min-h-[620px] sm:p-10 lg:min-h-0 lg:p-14">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#B78B45]">
              {activeScene.eyebrow}
            </span>
          </div>

          <div className="my-auto max-w-xl py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${collection}-${activeScene.id}-copy`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: FILM_EASE }}
              >
                <h3 className="text-3xl font-semibold uppercase leading-[1.14] tracking-[0.18em] text-[#FAF5EA] sm:text-4xl lg:text-[46px]">
                  {activeScene.title}
                </h3>

                <p className="mt-4 max-w-md text-xs leading-relaxed tracking-wide text-[#D8C19A]/90 sm:text-sm">
                  {activeScene.description}
                </p>

                {activeScene.showNotes && primaryProduct && (
                  <dl className="mt-6 grid max-w-lg grid-cols-1 gap-3 rounded-lg border border-[#D8C19A]/25 bg-[#08251D]/80 px-4 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <div>
                      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#B78B45]">
                        Top Notes
                      </dt>
                      <dd className="mt-1 text-xs font-medium leading-snug text-[#FAF5EA]">
                        {primaryProduct.notes.top}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#B78B45]">
                        Heart Notes
                      </dt>
                      <dd className="mt-1 text-xs font-medium leading-snug text-[#FAF5EA]">
                        {primaryProduct.notes.heart}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#B78B45]">
                        Base Notes
                      </dt>
                      <dd className="mt-1 text-xs font-medium leading-snug text-[#FAF5EA]">
                        {primaryProduct.notes.base}
                      </dd>
                    </div>
                  </dl>
                )}

                <div
                  onMouseEnter={() => setCtaHovered(true)}
                  onMouseLeave={() => setCtaHovered(false)}
                  className="mt-7 flex w-fit flex-wrap items-center gap-3"
                >
                  {primaryProduct && (
                    <button
                      type="button"
                      onClick={() => addItem(primaryProduct)}
                      className="noere-btn-wipe noere-btn-beige inline-flex h-11 items-center justify-center gap-2.5 rounded-lg px-7 text-[10px] font-semibold uppercase tracking-[0.2em]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>{activeScene.primaryCtaLabel}</span>
                    </button>
                  )}
                  {secondaryProduct && activeScene.secondaryCtaLabel && (
                    <button
                      type="button"
                      onClick={() => addItem(secondaryProduct)}
                      className="noere-btn-wipe noere-btn-forest inline-flex h-11 items-center justify-center rounded-lg px-6 text-[10px] font-semibold uppercase tracking-[0.2em]"
                    >
                      <span>{activeScene.secondaryCtaLabel}</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
