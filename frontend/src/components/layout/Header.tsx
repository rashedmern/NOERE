"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { TopMarqueeBar } from "@/components/layout/TopMarqueeBar";
import { MainNavbar } from "@/components/layout/MainNavbar";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { MobileMenuDrawer } from "@/components/layout/MobileMenuDrawer";
import { useCart } from "@/components/providers/CartProvider";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const { cartCount, cartOpen, openCart, closeCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 28);
  });

  if (pathname === "/signin") {
    return null;
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full">
        <TopMarqueeBar />
        <MainNavbar
          scrolled={scrolled}
          wishlistCount={0}
          cartCount={cartCount}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenCart={openCart}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <MobileMenuDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />
    </>
  );
}
