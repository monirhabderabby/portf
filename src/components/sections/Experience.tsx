"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio } from "@/data/portfolio";

const { experience } = portfolio;

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const scaleY = useTransform(progress, [0, 1], [0, 1]);
  const glowOpacity = useTransform(progress, [0, 0.05, 0.95, 1], [0, 1, 1, 0.4]);

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Experience"
        title="A track record of shipping and leading."
        description="From first engineering hire to tech lead — the roles that shaped how I build software and teams."
      />

      <ol ref={listRef} className="relative ml-1.5 sm:ml-3">
        {/* Static rail + scroll-linked progress line */}
        <span aria-hidden className="absolute top-2 bottom-2 left-0 w-px bg-line" />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-indigo-400 via-sky-400 to-emerald-400"
        />
        <motion.span
          aria-hidden
          style={{ scaleY, opacity: glowOpacity }}
          className="absolute top-2 bottom-2 -left-[3px] w-[7px] origin-top bg-gradient-to-b from-indigo-500/0 via-sky-400/25 to-emerald-400/0 blur-sm"
        />

        {experience.map((job, i) => (
          <li key={`${job.company}-${job.start}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span
              aria-hidden
              className="absolute top-2 -left-[5px] size-[11px] rounded-full border-2 border-bg bg-line-strong ring-1 ring-line"
            />
            <Reveal delay={i * 0.04}>
              <div className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
                <div className="pt-0.5">
                  <p className="font-mono text-sm text-muted">
                    {job.start} — {job.end}
                  </p>
                  <p className="mt-1 text-xs text-subtle">{job.location}</p>
                </div>
                <div className="rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-line-strong">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {job.role}{" "}
                    <span className="text-muted">
                      ·{" "}
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-4 hover:text-fg hover:underline"
                        >
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{job.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.impact.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-subtle">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                        <span className="text-pretty">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {job.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-line px-2 py-0.5 font-mono text-[0.7rem] text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
