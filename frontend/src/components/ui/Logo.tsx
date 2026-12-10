"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="NOÉRÉ Home"
      className={cn(
        "group relative inline-flex items-center justify-center select-none focus:outline-none",
        className
      )}
    >
      <motion.div
        animate={{ scale: compact ? 0.9 : 1 }}
        whileHover={{ scale: compact ? 0.94 : 1.03 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex items-center justify-center"
      >
        <Image
          src="/images/noere-logo.png"
          alt="NOÉRÉ Perfume House"
          width={459}
          height={191}
          priority
          className="h-10 w-auto object-contain sm:h-11 md:h-[50px]"
        />
      </motion.div>
    </Link>
  );
}
