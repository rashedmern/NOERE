"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Search, User, X } from "lucide-react";
import { LEFT_NAV_ITEMS, MARQUEE_TEXT } from "@/constants/navigation";

interface MobileMenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileMenuDrawer({
  open,
  onClose,
  onOpenSearch,
}: MobileMenuDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex justify-start bg-[#08251D]/70 backdrop-blur-xs lg:hidden"
        >
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile Navigation"
            className="flex h-full w-full max-w-sm flex-col justify-between border-r border-[#B78B45]/30 bg-[#08251D] p-6 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#D8C19A]/15 pb-5">
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#B78B45]">
                  NOÉRÉ Menu
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close mobile menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#D8C19A]/80 transition-colors hover:bg-white hover:text-[#08251D]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-8 space-y-5">
                {LEFT_NAV_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="font-editorial block text-2xl tracking-wide text-[#D8C19A] transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>

                    {item.children && (
                      <div className="mt-2.5 space-y-2 border-l border-[#B78B45]/45 pl-4">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={onClose}
                            className="block text-xs uppercase tracking-[0.18em] text-[#D8C19A]/70 transition-colors hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="space-y-4 border-t border-[#D8C19A]/15 pt-5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSearch();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#D8C19A]/25 bg-[#123B2C]/60 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#D8C19A]"
                >
                  <Search className="h-3.5 w-3.5 text-[#B78B45]" strokeWidth={1.5} />
                  Search
                </button>
                <Link
                  href="/wishlist"
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#D8C19A]/25 bg-[#123B2C]/60 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#D8C19A]"
                >
                  <Heart className="h-3.5 w-3.5 text-[#B78B45]" strokeWidth={1.5} />
                  Wishlist
                </Link>
                <Link
                  href="/account"
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#D8C19A]/25 bg-[#123B2C]/60 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#D8C19A]"
                >
                  <User className="h-3.5 w-3.5 text-[#B78B45]" strokeWidth={1.5} />
                  Profile
                </Link>
              </div>
              <p className="text-center text-[9px] uppercase tracking-[0.28em] text-[#D8C19A]/60">
                {MARQUEE_TEXT}
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
