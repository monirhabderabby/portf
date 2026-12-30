"use client";

import { motion, type Variants } from "framer-motion";
import { BrainCircuit, Database, Monitor, Server } from "lucide-react";
import type { ComponentType } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio, type SkillIcon } from "@/data/portfolio";

const { skills } = portfolio;

const icons: Record<SkillIcon, ComponentType<{ size?: number }>> = {
  frontend: Monitor,
  backend: Server,
  devops: Database,
  ai: BrainCircuit,
};

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.03, delayChildren: 0.15 },
  },
};

const chip: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Skills & stack"
        title="Tools I reach for to ship with confidence."
        description="A pragmatic, battle-tested toolkit — chosen for reliability, developer experience, and speed to production."
      />

      <motion.div
        variants={grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {skills.map((group) => {
          const Icon = icons[group.icon];
          return (
            <motion.div
              key={group.title}
              variants={card}
              className="rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-line-strong sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg border border-line bg-accent-soft text-accent">
                  <Icon size={17} />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{group.title}</h3>
                  <p className="text-sm text-subtle">{group.description}</p>
                </div>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <motion.li
                    key={s}
                    variants={chip}
                    className="rounded-full border border-line bg-bg/40 px-3 py-1 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
