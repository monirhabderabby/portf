"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { portfolio } from "@/data/portfolio";

const { profile, heroStack } = portfolio;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function StackMarquee() {
  // Duplicated once so the -50% translate loops seamlessly.
  const row = [...heroStack, ...heroStack];
  return (
    <div
      className="relative mx-auto mt-16 w-full max-w-3xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
      aria-label="Tech stack"
      role="region"
    >
      <ul className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {row.map((tech, i) => (
          <li
            key={`${tech}-${i}`}
            aria-hidden={i >= heroStack.length ? true : undefined}
            className="rounded-full border border-line bg-card px-3.5 py-1.5 font-mono text-xs whitespace-nowrap text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28"
    >
      {/* Background: radial spotlight + faded grid. Pure CSS, no layout cost. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-18rem] left-1/2 h-[42rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
        <div className="absolute top-[-6rem] left-[62%] h-[24rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8"
      >
        {profile.availability.available ? (
          <motion.a
            variants={item}
            href="#contact"
            className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-card py-1.5 pr-3.5 pl-3 text-xs text-muted backdrop-blur transition-colors hover:border-line-strong hover:text-fg sm:text-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability.label}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </motion.a>
        ) : null}

        <motion.h1
          variants={item}
          className="max-w-4xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          {profile.headline.lead}{" "}
          <span className="bg-gradient-to-b from-fg to-fg/45 bg-clip-text text-transparent">
            {profile.headline.highlight}
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg"
        >
          {profile.valueProposition}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <MagneticButton href="#projects" size="lg" className="w-full sm:w-auto">
            View Projects
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            Get in Touch
          </MagneticButton>
        </motion.div>

        <motion.div variants={item} className="w-full">
          <StackMarquee />
        </motion.div>
      </motion.div>
    </section>
  );
}
