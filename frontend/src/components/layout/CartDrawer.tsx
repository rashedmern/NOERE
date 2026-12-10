"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex justify-end bg-[#08251D]/70 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag"
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#B78B45]/30 bg-[#08251D] p-6 shadow-2xl sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#D8C19A]/15 pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#B78B45]">
                    NOÉRÉ Atelier
                  </p>
                  <h2 className="font-editorial mt-1 text-2xl text-[#D8C19A]">
                    Your Bag
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close shopping bag"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#D8C19A]/75 transition-colors hover:bg-[#123B2C] hover:text-[#D8C19A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B78B45]/35 bg-[#123B2C]">
                  <ShoppingBag
                    className="h-5 w-5 text-[#B78B45]"
                    strokeWidth={1.4}
                  />
                </div>
                <p className="font-editorial mt-5 text-xl text-[#D8C19A]">
                  Your bag is currently empty
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#D8C19A]/70">
                  Explore our extraits de parfum and discovery coffrets to
                  curate your signature scent wardrobe.
                </p>
                <Link
                  href="/collections"
                  onClick={onClose}
                  className="noere-btn-wipe noere-btn-gold-emerald mt-7 inline-flex items-center justify-center px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.24em]"
                >
                  <span>Browse Collections</span>
                </Link>
              </div>
            </div>

            <div className="border-t border-[#D8C19A]/15 pt-5 text-[11px] tracking-wide text-[#D8C19A]/65">
              Complimentary presentation box &amp; two 2ml vials with every
              full-bottle order.
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
