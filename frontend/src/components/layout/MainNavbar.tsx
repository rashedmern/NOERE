"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";
import { LEFT_NAV_ITEMS } from "@/constants/navigation";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

interface MainNavbarProps {
  scrolled: boolean;
  wishlistCount: number;
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
}

export function MainNavbar({
  scrolled,
  wishlistCount,
  cartCount,
  onOpenSearch,
  onOpenCart,
  onOpenMobileMenu,
}: MainNavbarProps) {
  const pathname = usePathname();
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  const collectionsItem = LEFT_NAV_ITEMS.find(
    (item) => item.children && item.children.length > 0
  );

  return (
    <motion.nav
      aria-label="Primary Navigation"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseLeave={() => setCollectionsOpen(false)}
      className={cn(
        "relative w-full border-b transition-colors duration-500",
        scrolled
          ? "border-[#B78B45]/20 bg-[#08251D] shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
          : "border-transparent bg-transparent"
      )}
    >
      <div
        className={cn(
          "mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 transition-all duration-500 sm:px-8 lg:px-12",
          scrolled ? "h-16" : "h-[78px]"
        )}
      >
        {/* Left Side: Mobile Trigger + All Collections, Gallery, Blog */}
        <div className="flex items-center gap-4 lg:gap-8">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FAF5EA]/90 transition-colors hover:bg-[#123B2C]/80 hover:text-[#D8C19A] lg:hidden"
          >
            <Menu className="h-[19px] w-[19px]" strokeWidth={1.6} />
          </button>

          <ul className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {LEFT_NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              const hasChildren = Boolean(item.children?.length);

              return (
                <li
                  key={item.href}
                  onMouseEnter={() => {
                    if (hasChildren) setCollectionsOpen(true);
                    else setCollectionsOpen(false);
                  }}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative inline-flex items-center gap-1.5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
                      isActive
                        ? "text-[#FAF5EA]"
                        : "text-[#FAF5EA]/85 hover:text-[#D8C19A]"
                    )}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 transition-transform duration-300",
                          collectionsOpen ? "rotate-180 text-[#B78B45]" : ""
                        )}
                        strokeWidth={1.6}
                      />
                    )}
                    <span
                      className={cn(
                        "absolute inset-x-0 bottom-0.5 h-[1px] origin-left bg-[#B78B45] transition-transform duration-300",
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Center: NOÉRÉ Brand Logo */}
        <div className="flex items-center justify-center px-2">
          <Logo compact={scrolled} />
        </div>

        {/* Right Side: Search, Wishlist, Profile, Cart */}
        <div className="flex items-center justify-end gap-1 sm:gap-2.5 lg:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search fragrances"
            title="Search"
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FAF5EA]/90 transition-all duration-300 hover:bg-[#123B2C]/80 hover:text-[#D8C19A]"
          >
            <Search
              className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105"
              strokeWidth={1.7}
            />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            title="Wishlist"
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FAF5EA]/90 transition-all duration-300 hover:bg-[#123B2C]/80 hover:text-[#D8C19A]"
          >
            <Heart
              className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105"
              strokeWidth={1.7}
            />
            {wishlistCount > 0 && (
              <span className="absolute right-1 top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#B78B45] px-1 text-[9px] font-semibold leading-none text-[#08251D]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            aria-label="Profile"
            title="Profile"
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FAF5EA]/90 transition-all duration-300 hover:bg-[#123B2C]/80 hover:text-[#D8C19A]"
          >
            <User
              className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-105"
              strokeWidth={1.6}
            />
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            title="Cart"
            className="group relative inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-2.5 text-[#FAF5EA]/95 transition-all duration-300 hover:bg-[#123B2C]/80 hover:text-[#D8C19A]"
          >
            <ShoppingBag
              className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-105"
              strokeWidth={1.6}
            />
            <span className="text-[10px] font-semibold tracking-[0.12em] text-[#D8C19A]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Mega-Dropdown for All Collections */}
      <AnimatePresence>
        {collectionsOpen && collectionsItem?.children && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-40 hidden border-b border-[#B78B45]/25 bg-[#123B2C] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:block"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-8">
              <div className="col-span-4 border-r border-[#D8C19A]/15 pr-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#B78B45]">
                  NOÉRÉ Olfactory Archive
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-normal tracking-wide text-[#D8C19A]">
                  Curated Extraits &amp; Studies
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#D8C19A]/70">
                  Independent small-batch compositions macerated for depth,
                  luminous sillage, and enduring skin alchemy.
                </p>
                <Link
                  href="/collections"
                  onClick={() => setCollectionsOpen(false)}
                  className="mt-5 inline-flex items-center gap-2 border-b border-[#B78B45]/60 pb-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8C19A] transition-colors hover:border-[#D8C19A] hover:text-[#B78B45]"
                >
                  Explore All Collections
                </Link>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-4">
                {collectionsItem.children.map((sub, idx) => (
                  <motion.div
                    key={sub.href}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.04 }}
                  >
                    <Link
                      href={sub.href}
                      onClick={() => setCollectionsOpen(false)}
                      className="group block rounded-sm border border-[#D8C19A]/10 bg-[#08251D]/45 p-4 transition-all duration-300 hover:border-[#B78B45]/55 hover:bg-[#08251D]/85"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#D8C19A] transition-colors group-hover:text-[#B78B45]">
                          {sub.label}
                        </span>
                        {sub.tag && (
                          <span className="border border-[#B78B45]/50 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#B78B45]">
                            {sub.tag}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#D8C19A]/68">
                        {sub.description}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
