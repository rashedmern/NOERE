"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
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
            <div className="flex min-h-0 flex-1 flex-col">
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#D8C19A]/75 transition-colors hover:bg-white hover:text-[#08251D]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              {items.length === 0 ? (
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
              ) : (
                <ul className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 border-b border-[#D8C19A]/12 pb-4"
                    >
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#123B2C]">
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF5EA]">
                              {product.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#D8C19A]/70">
                              {product.volume} · {product.concentration}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#D8C19A]/60 transition-colors hover:bg-white hover:text-[#08251D]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#D8C19A]/25">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center text-[#D8C19A] transition-colors hover:bg-white hover:text-[#08251D]"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.6} />
                            </button>
                            <span className="px-2.5 text-[11px] font-medium text-[#FAF5EA]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center text-[#D8C19A] transition-colors hover:bg-white hover:text-[#08251D]"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.6} />
                            </button>
                          </div>
                          <p className="text-xs font-semibold tracking-wider text-[#D8C19A]">
                            ${product.price * quantity}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-[#D8C19A]/15 pt-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em]">
                  <span className="text-[#D8C19A]/75">Subtotal</span>
                  <span className="text-sm font-semibold text-[#FAF5EA]">
                    ${subtotal}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#D8C19A]/60">
                  Use code <strong className="text-[#B78B45]">MIDROSE10</strong>{" "}
                  for 10% off at checkout.
                </p>
                <Link
                  href="/collections"
                  onClick={onClose}
                  className="noere-btn-wipe noere-btn-beige mt-4 flex w-full items-center justify-center py-3 text-[11px] font-semibold uppercase tracking-[0.24em]"
                >
                  <span>Proceed to Ritual Checkout</span>
                </Link>
              </div>
            ) : (
              <div className="border-t border-[#D8C19A]/15 pt-5 text-[11px] tracking-wide text-[#D8C19A]/65">
                Complimentary presentation box &amp; two 2ml vials with every
                full-bottle order.
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
