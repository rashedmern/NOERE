"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ShoppingBag } from "lucide-react";
import {
  MUST_HAVE_PRODUCTS,
  type FragranceProduct,
} from "@/constants/fragrances";
import { ProductFilmCard } from "@/components/sections/ProductFilmCard";
import { useCart } from "@/components/providers/CartProvider";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "midnight-coast" | "rose-veil" | "duo";

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Collections" },
  { key: "midnight-coast", label: "Midnight Coast" },
  { key: "rose-veil", label: "Rosé Veil" },
  { key: "duo", label: "Duo & Coffret" },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

function MustHaveCard({
  product,
  index,
  onAddToBag,
}: {
  product: FragranceProduct;
  index: number;
  onAddToBag: (item: FragranceProduct) => void;
}) {
  const [showNotes, setShowNotes] = useState(false);
  const [showPortrait, setShowPortrait] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.55,
        delay: index * 0.06,
        ease: LUXURY_EASE,
      }}
      className="group flex flex-col"
    >
      {/* Curved Inner Studio Image Container (no outer box border) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#061D17]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "object-cover will-change-transform transition-[transform,opacity] duration-500 ease-out",
            product.imagePosition ?? "object-center",
            product.hoverImage
              ? cn(
                  "group-hover:scale-[1.03] group-hover:opacity-0",
                  showPortrait ? "opacity-0" : "opacity-100"
                )
              : "group-hover:scale-[1.03]"
          )}
        />

        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={product.hoverImageAlt ?? product.imageAlt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className={cn(
              "object-cover will-change-transform transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.02] group-hover:opacity-100",
              product.hoverImagePosition ?? "object-center",
              showPortrait ? "opacity-100" : "opacity-0"
            )}
          />
        )}

        {/* Touch portrait switcher */}
        {product.hoverImage && !showNotes && (
          <button
            type="button"
            onClick={() => setShowPortrait((prev) => !prev)}
            className="absolute bottom-3 left-3 z-10 rounded-md border border-[#D8C19A]/35 bg-[#08251D]/85 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#D8C19A] transition-colors hover:bg-white hover:text-[#08251D] lg:hidden"
          >
            {showPortrait ? "Bottle" : "Character"}
          </button>
        )}

        {/* GPU-composited Olfactory Notes Overlay inside the frame (zero layout shift) */}
        <AnimatePresence>
          {showNotes && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="absolute inset-x-0 bottom-0 z-20 border-t border-[#B78B45]/45 bg-[#08251D]/96 p-4 sm:p-5"
            >
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#B78B45]">
                Olfactory Notes · {product.volume}
              </p>
              <dl className="mt-3 space-y-2 text-xs sm:text-[13px]">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="shrink-0 font-semibold uppercase tracking-[0.16em] text-[#D8C19A]">
                    Top
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {product.notes.top}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="shrink-0 font-semibold uppercase tracking-[0.16em] text-[#D8C19A]">
                    Heart
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {product.notes.heart}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="shrink-0 font-semibold uppercase tracking-[0.16em] text-[#D8C19A]">
                    Base
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {product.notes.base}
                  </dd>
                </div>
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Minimal Editorial Product Details */}
      <div className="pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[15px] font-semibold uppercase tracking-[0.16em] text-[#FAF5EA] sm:text-base">
            <Link
              href={product.href}
              className="transition-colors duration-200 hover:text-white"
            >
              {product.name}
            </Link>
          </h3>
          <span className="shrink-0 text-sm font-semibold tracking-[0.08em] text-[#D8C19A]">
            ${product.price}
          </span>
        </div>

        <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#D8C19A]/70">
          {product.subtitle}
        </p>

        {/* Equal Premium Action Row */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onAddToBag(product)}
            className="noere-btn-wipe noere-btn-beige inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-[10px] font-semibold uppercase tracking-[0.18em]"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
            <span>Add to Cart</span>
          </button>
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            aria-expanded={showNotes}
            className="noere-btn-wipe noere-btn-forest inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-[10px] font-semibold uppercase tracking-[0.18em]"
          >
            <span>{showNotes ? "Hide Notes" : "Notes"}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 shrink-0 transition-transform duration-300",
                showNotes && "rotate-180"
              )}
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function MustHaveShowcase() {
  const { addItem } = useCart();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const allCollectionProducts = useMemo(
    () => MUST_HAVE_PRODUCTS.filter((item) => item.featuredInAll),
    []
  );

  return (
    <section
      aria-labelledby="must-have-heading"
      className="relative w-full bg-[#08251D] pb-24 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      {/* Full-width edge-to-edge layout outside fixed container */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Centered Header matching Afnan Must-Have hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.36em] text-[#B78B45] sm:text-[11px]">
            Must Have
          </p>
          <h2
            id="must-have-heading"
            className="mt-2.5 text-2xl font-semibold uppercase tracking-[0.24em] text-[#FAF5EA] sm:text-3xl lg:text-[34px]"
          >
            Collections
          </h2>

          {/* Hairline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter Must-Have collections"
            className="mt-7 flex flex-wrap items-center justify-center gap-6 sm:gap-9"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={cn(
                    "relative pb-2 text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-200 sm:text-[11px]",
                    isActive
                      ? "text-[#FAF5EA]"
                      : "text-[#D8C19A]/60 hover:text-white"
                  )}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="must-have-active-tab"
                      transition={{ duration: 0.32, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[1px] bg-[#B78B45]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* All Collections: 4-Column Grid | Specific Tab: Single Large Animated Product-Film Card */}
        {activeFilter === "all" ? (
          <div className="mt-12 grid w-full grid-cols-1 items-start gap-x-5 gap-y-12 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {allCollectionProducts.map((product, index) => (
              <MustHaveCard
                key={product.id}
                product={product}
                index={index}
                onAddToBag={addItem}
              />
            ))}
          </div>
        ) : (
          <ProductFilmCard collection={activeFilter} />
        )}

        {/* Quiet Bottom Collection Link */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/collections"
            className="noere-btn-wipe noere-btn-forest inline-flex items-center justify-center rounded-lg px-8 py-3 text-[10px] font-semibold uppercase tracking-[0.26em]"
          >
            <span>All Collections</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
