"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { QUICK_SEARCH_FRAGRANCES } from "@/constants/navigation";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const filtered = QUICK_SEARCH_FRAGRANCES.filter((item) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      item.name.toLowerCase().includes(term) ||
      item.notes.toLowerCase().includes(term) ||
      item.concentration.toLowerCase().includes(term)
    );
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex flex-col bg-[#08251D]/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full border-b border-[#B78B45]/30 bg-[#123B2C] px-4 py-8 shadow-2xl sm:px-8 lg:px-12"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center justify-between border-b border-[#D8C19A]/25 pb-3">
                <div className="flex flex-1 items-center gap-3">
                  <Search
                    className="h-4 w-4 text-[#B78B45]"
                    strokeWidth={1.5}
                  />
                  <input
                    type="text"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search scents, notes (amber, saffron, oud)..."
                    className="w-full bg-transparent text-sm tracking-wide text-[#D8C19A] placeholder:text-[#D8C19A]/45 focus:outline-none sm:text-base"
                  />
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#D8C19A]/75 transition-colors hover:bg-[#08251D]/60 hover:text-[#D8C19A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B78B45]">
                  {query ? "Matching Compositions" : "Signature Creations"}
                </p>

                {filtered.length === 0 ? (
                  <p className="mt-4 text-sm text-[#D8C19A]/70">
                    No fragrances matched &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {filtered.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-center justify-between border border-[#D8C19A]/15 bg-[#08251D]/60 p-4 transition-all duration-300 hover:border-[#B78B45]/70 hover:bg-[#08251D]"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-editorial text-lg text-[#D8C19A]">
                              {item.name}
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.18em] text-[#B78B45]">
                              {item.volume}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#D8C19A]/68">
                            {item.notes}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#B78B45] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D8C19A]"
                          strokeWidth={1.5}
                        />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
