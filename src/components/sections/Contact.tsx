"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { portfolio } from "@/data/portfolio";

const { profile, socials, contact } = portfolio;

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts (e.g. LAN IP in dev).
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("Copy failed");
}

export function Contact() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await copyText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2200);
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`;

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-line bg-card px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
            <div className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {contact.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted text-pretty">
            {contact.subheading}
          </p>

          {/* Email chip */}
          <div className="mx-auto mt-10 flex w-full max-w-md items-center gap-2 rounded-full border border-line bg-bg/60 p-1.5 pl-5 backdrop-blur">
            <Mail size={16} className="shrink-0 text-subtle" aria-hidden />
            <span className="min-w-0 flex-1 truncate text-left font-mono text-sm text-fg">
              {profile.email}
            </span>
            <MagneticButton
              onClick={handleCopy}
              variant="secondary"
              size="sm"
              strength={0.15}
              aria-label={status === "copied" ? "Email copied" : "Copy email address"}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={status === "copied" ? "check" : "copy"}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex"
                >
                  {status === "copied" ? (
                    <Check size={15} className="text-emerald-400" />
                  ) : (
                    <Copy size={15} />
                  )}
                </motion.span>
              </AnimatePresence>
              <span>{status === "copied" ? "Copied" : "Copy"}</span>
            </MagneticButton>
          </div>

          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton href={mailto} size="lg" external={false} className="w-full max-w-md sm:w-auto">
              <Mail size={16} /> Send Email
            </MagneticButton>
          </div>

          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-subtle">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
            {contact.responseTime}
          </p>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {socials.map((s) => (
              <li key={s.platform}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-bg/40 px-4 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                >
                  <SocialIcon platform={s.platform} size={16} />
                  <span>{s.label}</span>
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Toast */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
        <AnimatePresence>
          {status !== "idle" ? (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="flex items-center gap-2.5 rounded-full border border-line bg-bg-elevated px-4 py-2.5 text-sm shadow-xl"
            >
              {status === "copied" ? (
                <>
                  <Check size={15} className="text-emerald-400" />
                  Email copied to clipboard
                </>
              ) : (
                <>Couldn&apos;t copy — please copy {profile.email} manually</>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
