"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { WELCOME_PROMO } from "@/constants/navigation";

const SCRATCH_STORAGE_KEY = "noere_welcome_scratch_revealed_v1";

function drawBrushedChampagneFoil(
  canvas: HTMLCanvasElement,
  width: number,
  height: number
): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Diagonal brushed champagne-gold metallic foil (contrasts sharply with emerald green underneath)
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#C9B084");
  grad.addColorStop(0.28, "#E3D3B3");
  grad.addColorStop(0.55, "#BFA06C");
  grad.addColorStop(0.82, "#DFCFAF");
  grad.addColorStop(1, "#B6965E");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Fine vertical foil pinstripes matching ticket aesthetic
  ctx.strokeStyle = "rgba(8, 37, 29, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 10; x < width; x += 11) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }

  // Subtle horizontal brushed sheen streaks
  ctx.strokeStyle = "rgba(255, 250, 238, 0.14)";
  for (let y = 6; y < height; y += 9) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }

  // Top & bottom etched hairline rules
  ctx.strokeStyle = "rgba(8, 37, 29, 0.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(18, 34);
  ctx.lineTo(width - 18, 34);
  ctx.moveTo(18, height - 34);
  ctx.lineTo(width - 18, height - 34);
  ctx.stroke();

  // Etched dark forest typography on metallic foil
  ctx.fillStyle = "rgba(8, 37, 29, 0.78)";
  ctx.font = '600 9.5px "Montserrat", sans-serif';
  ctx.textBaseline = "middle";

  ctx.textAlign = "left";
  ctx.fillText("N° 01", 20, 19);
  ctx.fillText("VOL. EXCL", 20, height - 18);

  ctx.textAlign = "right";
  ctx.fillText("MEMBER PERK", width - 20, 19);
  ctx.fillText("BEARER ONLY", width - 20, height - 18);

  // Center SCRATCH stamp
  ctx.textAlign = "center";
  ctx.fillStyle = "#08251D";
  ctx.font = '700 30px "Montserrat", sans-serif';
  ctx.fillText("S C R A T C H", width / 2, height / 2 - 7);

  ctx.fillStyle = "rgba(8, 37, 29, 0.72)";
  ctx.font = '600 9.5px "Montserrat", sans-serif';
  ctx.fillText(
    "R E V E A L  ·  R E D E E M  ·  R E P E A T",
    width / 2,
    height / 2 + 20
  );
}

export function ScratchCardModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const autoWipeRafRef = useRef<number | null>(null);

  // Open 3 seconds after load, unless user already scratched/revealed it
  useEffect(() => {
    if (pathname === "/signin") return;
    try {
      if (window.localStorage.getItem(SCRATCH_STORAGE_KEY) === "true") {
        return;
      }
    } catch {
      // Ignore storage read errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, WELCOME_PROMO.delayMs);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Persist reveal state so it never reappears after being scratched once
  useEffect(() => {
    if (!revealed) return;
    try {
      window.localStorage.setItem(SCRATCH_STORAGE_KEY, "true");
    } catch {
      // Ignore storage write errors
    }
  }, [revealed]);

  // Dismiss on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Render brushed foil canvas on open
  useEffect(() => {
    if (!open || revealed) return;

    const rafId = window.requestAnimationFrame(() => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        drawBrushedChampagneFoil(canvas, rect.width, rect.height);
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [open, revealed]);

  useEffect(() => {
    return () => {
      if (autoWipeRafRef.current) {
        window.cancelAnimationFrame(autoWipeRafRef.current);
      }
    };
  }, []);

  const checkScratchedProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const pixels = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let sampled = 0;
    const stride = 24;

    for (let i = 3; i < pixels.length; i += 4 * stride) {
      sampled++;
      if (pixels[i] < 40) cleared++;
    }

    if (sampled > 0 && cleared / sampled >= 0.38) {
      setRevealed(true);
    }
  }, [revealed]);

  const eraseAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || revealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 38;

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      } else {
        ctx.moveTo(x - 0.1, y - 0.1);
      }
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();

      lastPointRef.current = { x, y };
      strokeCountRef.current += 1;

      if (strokeCountRef.current % 6 === 0) {
        checkScratchedProgress();
      }
    },
    [checkScratchedProgress, revealed]
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsScratching(true);
    lastPointRef.current = null;
    eraseAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isScratching || revealed) return;
    eraseAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isScratching) return;
    setIsScratching(false);
    lastPointRef.current = null;
    checkScratchedProgress();
  };

  // Multi-stroke zig-zag scratch reveal when button is clicked
  const handleButtonReveal = () => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) {
      setRevealed(true);
      return;
    }

    const rect = container.getBoundingClientRect();
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      setRevealed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const waypoints = [
      { x: rect.width * 0.12, y: rect.height * 0.28 },
      { x: rect.width * 0.35, y: rect.height * 0.72 },
      { x: rect.width * 0.52, y: rect.height * 0.24 },
      { x: rect.width * 0.68, y: rect.height * 0.75 },
      { x: rect.width * 0.88, y: rect.height * 0.32 },
    ];

    let seg = 0;
    let t = 0;
    let prev = waypoints[0];

    const animateScratch = () => {
      t += 0.22;
      if (t >= 1) {
        seg += 1;
        t = 0;
      }

      if (seg >= waypoints.length - 1) {
        setRevealed(true);
        return;
      }

      const start = waypoints[seg];
      const end = waypoints[seg + 1];
      const cur = {
        x: start.x + (end.x - start.x) * t,
        y: start.y + (end.y - start.y) * t,
      };

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 64;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(cur.x, cur.y);
      ctx.stroke();
      ctx.restore();

      prev = cur;
      autoWipeRafRef.current = window.requestAnimationFrame(animateScratch);
    };

    autoWipeRafRef.current = window.requestAnimationFrame(animateScratch);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(WELCOME_PROMO.code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = WELCOME_PROMO.code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#08251D]/78 px-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="scratch-card-title"
            className="relative w-full max-w-[446px] rounded-[26px] border border-[#08251D]/15 bg-[#FAF8F4] p-7 text-[#08251D] shadow-[9px_9px_0px_#041510,0_26px_70px_rgba(0,0,0,0.55)] sm:p-8"
          >
            {/* Top-right circular close button matching reference ring */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close welcome scratch card"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#123B2C] bg-[#FAF8F4] text-[#08251D] transition-colors duration-200 hover:bg-white hover:text-[#08251D] focus:outline-none"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            {/* Editorial Headline */}
            <div className="pr-12">
              <h2
                id="scratch-card-title"
                className="text-[24px] font-semibold uppercase leading-[1.18] tracking-[0.14em] text-[#08251D] sm:text-[26px]"
              >
                WELCOME GIFT,
                <span className="mt-1 block text-[#123B2C]">SCRATCH TO REDEEM</span>
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-[#08251D]/75">
                One discount, hidden under the foil. Reveal it below and
                we&apos;ll tuck it into your next checkout.
              </p>
            </div>

            {/* Interactive Scratch Card: Champagne Foil -> Emerald Green Reveal */}
            <div
              ref={containerRef}
              className="relative mt-6 h-[182px] w-full select-none overflow-hidden rounded-2xl border border-[#123B2C]/35 bg-[#123B2C]"
            >
              {/* Emerald Green Revealed Layer Underneath */}
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F3829] via-[#123B2C] to-[#08251D] px-5 py-3.5 text-[#D8C19A]">
                {/* Sweeping specular glare ribbon across the green surface */}
                <span
                  aria-hidden="true"
                  className="noere-glare-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[#FFF6DF]/18 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-[#D8C19A]/25 pb-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#D8C19A]/85">
                  <span>N° 01</span>
                  <span>{WELCOME_PROMO.storyLabel}</span>
                </div>

                {/* Big, bold MIDROSE10 with sweeping left-to-right metallic gold shine */}
                <div className="relative z-10 flex flex-col items-center justify-center py-1 text-center">
                  <p className="noere-shining-code font-sans text-[40px] font-extrabold uppercase leading-none tracking-[0.12em] sm:text-[46px]">
                    MIDROSE
                    <span className="ml-1 inline-block text-[44px] sm:text-[50px]">
                      10
                    </span>
                  </p>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D8C19A]/90">
                    {WELCOME_PROMO.discountLabel}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-[#D8C19A]/25 pt-2 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#D8C19A]/85">
                  <span>VOL. EXCL</span>
                  <span>BEARER ONLY</span>
                </div>
              </div>

              {/* Brushed Champagne Metallic Scratch Foil Canvas */}
              <AnimatePresence>
                {!revealed && (
                  <motion.canvas
                    ref={canvasRef}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    aria-label="Scratch this foil area to reveal promo code MIDROSE10"
                    className="absolute inset-0 z-20 h-full w-full touch-none cursor-grab active:cursor-grabbing"
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Footer Action Row */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-[10px] font-medium uppercase leading-snug tracking-[0.18em] text-[#08251D]/65">
                {revealed ? (
                  <>
                    10% OFF UNLOCKED
                    <span className="block font-semibold text-[#123B2C]">
                      MIDNIGHT COAST · ROSE VEIL
                    </span>
                  </>
                ) : (
                  <>
                    SINGLE USE · AUTO-
                    <span className="block">APPLIES</span>
                  </>
                )}
              </p>

              <AnimatePresence mode="wait">
                {!revealed ? (
                  <motion.button
                    key="reveal-btn"
                    type="button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={handleButtonReveal}
                    className="noere-btn-wipe noere-btn-emerald-gold group inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  >
                    <span>Scratch to Reveal</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#B78B45] transition-colors group-hover:text-[#08251D]" strokeWidth={1.9} />
                  </motion.button>
                ) : (
                  <motion.button
                    key="copy-btn"
                    type="button"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={handleCopyCode}
                    className="noere-btn-wipe noere-btn-gold-emerald inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2.3} />
                        <span>Copied · {WELCOME_PROMO.code}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Copy Code</span>
                      </>
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
