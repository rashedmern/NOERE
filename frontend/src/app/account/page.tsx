"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LogIn, LogOut, MapPin, Package, User } from "lucide-react";

interface StoredAccount {
  email: string;
  provider: string;
  signedInAt: string;
}

const STORAGE_KEY = "noere_member_session";

export default function AccountPage() {
  const [session, setSession] = useState<StoredAccount | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSession(JSON.parse(raw) as StoredAccount);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSignOut = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSession(null);
  };

  return (
    <section className="mx-auto flex min-h-screen max-w-[1440px] flex-col items-center justify-center px-4 pb-20 pt-36 sm:px-8 lg:px-12">
      {!session ? (
        /* Signed-Out Gate — Exact Corvien /account card structure in Forest Luxe */
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-[780px] flex-col items-center justify-center rounded-2xl border border-[#D8C19A]/18 bg-[#123B2C]/55 px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B78B45]/40 bg-[#08251D] text-[#D8C19A]">
            <LogIn className="h-5 w-5" strokeWidth={1.6} />
          </div>

          <h1 className="mt-6 text-xl font-semibold tracking-[0.06em] text-[#FAF5EA] sm:text-2xl">
            Sign in to your account
          </h1>
          <p className="mt-2.5 max-w-md text-xs leading-relaxed tracking-wide text-[#D8C19A]/75 sm:text-[13px]">
            Access your orders, manage addresses, and update your account
            details.
          </p>

          <Link
            href="/signin"
            className="noere-btn-wipe noere-btn-beige mt-7 inline-flex min-w-[136px] items-center justify-center rounded-lg px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em]"
          >
            <span>Sign In</span>
          </Link>
        </motion.div>
      ) : (
        /* Signed-In Member Atelier Dashboard */
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[920px]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#D8C19A]/18 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#B78B45]">
                NOÉRÉ Member Atelier
              </p>
              <h1 className="mt-2 text-2xl font-semibold uppercase tracking-[0.16em] text-[#FAF5EA] sm:text-3xl">
                Welcome Back
              </h1>
              <p className="mt-1.5 text-xs tracking-wide text-[#D8C19A]/75">
                Signed in as{" "}
                <span className="font-medium text-[#D8C19A]">
                  {session.email}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="noere-btn-wipe noere-btn-forest inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em]"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.7} />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-[#D8C19A]/15 bg-[#123B2C]/55 p-6">
              <div className="flex items-center gap-2.5 text-[#B78B45]">
                <Package className="h-4 w-4" strokeWidth={1.6} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                  Orders
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-[#FAF5EA]">
                No orders placed yet
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D8C19A]/70">
                Use privilege code <strong className="text-[#B78B45]">MIDROSE10</strong>{" "}
                for 10% off Midnight Coast or Rosé Veil.
              </p>
            </div>

            <div className="rounded-xl border border-[#D8C19A]/15 bg-[#123B2C]/55 p-6">
              <div className="flex items-center gap-2.5 text-[#B78B45]">
                <MapPin className="h-4 w-4" strokeWidth={1.6} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                  Addresses
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-[#FAF5EA]">
                No saved addresses
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D8C19A]/70">
                Your primary shipping address will save automatically after your
                first order.
              </p>
            </div>

            <div className="rounded-xl border border-[#D8C19A]/15 bg-[#123B2C]/55 p-6">
              <div className="flex items-center gap-2.5 text-[#B78B45]">
                <User className="h-4 w-4" strokeWidth={1.6} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                  Profile
                </span>
              </div>
              <p className="mt-4 truncate text-sm font-medium text-[#FAF5EA]">
                {session.email}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D8C19A]/70">
                Verified via {session.provider}.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
