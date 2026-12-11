"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const STORAGE_KEY = "noere_member_session";

type LegalDoc = "terms" | "privacy" | null;

export default function SignInPage() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  const completeSignIn = (userEmail: string, provider: string) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          email: userEmail,
          provider,
          signedInAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }
    router.push("/account");
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStep("code");
  };

  const handleCodeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim().length < 4) {
      setError("Enter the 6-digit verification code.");
      return;
    }
    setError("");
    completeSignIn(email.trim(), "Email Verification");
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#08251D] px-4 py-8 text-[#D8C19A] sm:px-8 sm:py-10">
      {/* Top Bar: Subtle Return Link + Centered NOÉRÉ Logo */}
      <header className="mx-auto grid w-full max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D8C19A]/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span className="hidden sm:inline">Boutique</span>
          </Link>
        </div>
        <div className="flex justify-center">
          <Logo />
        </div>
        <div />
      </header>

      {/* Center Auth Card — Forest Luxe Dark Emerald (zero white) */}
      <main className="mx-auto my-auto w-full max-w-[410px] py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[#D8C19A]/18 bg-[#123B2C]/70 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-9"
        >
          <AnimatePresence mode="wait">
            {step === "email" ? (
              <motion.div
                key="email-step"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.25 }}
              >
                <h1 className="text-xl font-semibold tracking-[0.06em] text-[#FAF5EA]">
                  Sign in
                </h1>
                <p className="mt-1 text-xs tracking-wide text-[#D8C19A]/70">
                  Sign in or create an account
                </p>

                {/* Primary Express Sign-In Button with "Last used" pill */}
                <div className="relative mt-6">
                  <span className="pointer-events-none absolute -top-2.5 right-3 z-20 rounded-full border border-[#B78B45]/60 bg-[#08251D] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#D8C19A]">
                    Last used
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      completeSignIn("member@noere.com", "Google Express")
                    }
                    className="noere-btn-wipe noere-btn-gold-emerald flex w-full items-center justify-center gap-2.5 rounded-lg py-3 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 fill-current"
                    >
                      <path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.3c1.9-1.8 3-4.4 3-7.3zM12 22c2.7 0 5-.9 6.7-2.5l-3.3-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H2.9v2.6C4.6 19.8 8 22 12 22zM6.3 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H2.9C2.3 8.9 2 10.4 2 12s.3 3.1.9 4.4l3.4-2.6zM12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8 2 4.6 4.2 2.9 7.6l3.4 2.6C7.1 7.8 9.4 6 12 6z" />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </div>

                {/* Hairline Divider */}
                <div className="my-5 flex items-center gap-3">
                  <div className="h-[1px] flex-1 bg-[#D8C19A]/18" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#D8C19A]/55">
                    or
                  </span>
                  <div className="h-[1px] flex-1 bg-[#D8C19A]/18" />
                </div>

                {/* Email Input with Inline Submit Arrow */}
                <form onSubmit={handleEmailSubmit} noValidate>
                  <label htmlFor="signin-email" className="sr-only">
                    Email
                  </label>
                  <div className="flex items-center rounded-lg border border-[#D8C19A]/25 bg-[#08251D] transition-colors focus-within:border-[#B78B45]">
                    <input
                      id="signin-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Email"
                      className="w-full bg-transparent px-4 py-3 text-xs tracking-wide text-[#FAF5EA] placeholder:text-[#D8C19A]/45 focus:outline-none sm:text-[13px]"
                    />
                    <button
                      type="submit"
                      aria-label="Continue with email"
                      className="mr-1.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#D8C19A] transition-colors hover:bg-white hover:text-[#08251D]"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </button>
                  </div>

                  {error && (
                    <p className="mt-2 text-[11px] text-[#B78B45]">{error}</p>
                  )}
                </form>

                <p className="mt-5 text-[11px] leading-relaxed text-[#D8C19A]/60">
                  By continuing, you agree to our{" "}
                  <button
                    type="button"
                    onClick={() => setLegalDoc("terms")}
                    className="underline decoration-[#D8C19A]/40 underline-offset-4 transition-colors hover:text-white"
                  >
                    Terms of service
                  </button>
                  .
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="code-step"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h1 className="text-xl font-semibold tracking-[0.06em] text-[#FAF5EA]">
                  Enter code
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-[#D8C19A]/75">
                  Sent to <span className="text-[#FAF5EA]">{email}</span>
                </p>

                <form onSubmit={handleCodeSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="signin-code" className="sr-only">
                      6-digit verification code
                    </label>
                    <input
                      id="signin-code"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      autoFocus
                      value={code}
                      onChange={(e) => {
                        setCode(e.target.value.replace(/\D/g, ""));
                        if (error) setError("");
                      }}
                      placeholder="6-digit code"
                      className="w-full rounded-lg border border-[#D8C19A]/25 bg-[#08251D] px-4 py-3 text-center text-sm font-semibold tracking-[0.35em] text-[#FAF5EA] placeholder:tracking-normal placeholder:font-normal placeholder:text-[#D8C19A]/45 focus:border-[#B78B45] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p className="text-[11px] text-[#B78B45]">{error}</p>
                  )}

                  <button
                    type="submit"
                    className="noere-btn-wipe noere-btn-beige flex w-full items-center justify-center rounded-lg py-3 text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    <span>Verify &amp; Sign In</span>
                  </button>
                </form>

                <button
                  type="button"
                  onClick={() => {
                    setStep("email");
                    setCode("");
                    setError("");
                  }}
                  className="mt-5 text-[11px] uppercase tracking-[0.18em] text-[#D8C19A]/70 underline underline-offset-4 transition-colors hover:text-white"
                >
                  Use a different email
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Bottom Legal Link */}
      <footer className="text-center">
        <button
          type="button"
          onClick={() => setLegalDoc("privacy")}
          className="text-[11px] tracking-wide text-[#D8C19A]/65 underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          Privacy policy
        </button>
      </footer>

      {/* Concise Forest Luxe Legal Drawer */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalDoc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08251D]/80 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl border border-[#B78B45]/35 bg-[#123B2C] p-6 text-[#D8C19A] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D8C19A]/15 pb-3">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FAF5EA]">
                  {legalDoc === "terms" ? "Terms of Service" : "Privacy Policy"}
                </h2>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close legal dialog"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#D8C19A]/75 transition-colors hover:bg-white hover:text-[#08251D]"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#D8C19A]/80">
                {legalDoc === "terms"
                  ? "By signing in to your NOÉRÉ account, you agree to use member privileges—including single-use promotional codes such as MIDROSE10—solely for personal orders at NOÉRÉ Maison de Parfum."
                  : "NOÉRÉ stores only the essential email and order preferences required to fulfill your fragrance orders and protect your member session. We never sell or share personal information."}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
