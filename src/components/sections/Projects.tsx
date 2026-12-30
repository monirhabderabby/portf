"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio, type Project } from "@/data/portfolio";

const { projects, projectCategories } = portfolio;
type Filter = (typeof projectCategories)[number];

/* ---------------------------------------------------------------------------
 * Filter tabs
 * ------------------------------------------------------------------------ */

function FilterTabs({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="-mx-5 mb-8 flex overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
    >
      <div className="flex gap-1 rounded-full border border-line bg-card p-1">
        {projectCategories.map((cat) => {
          const selected = value === cat;
          const count =
            cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="projects-grid"
              onClick={() => onChange(cat)}
              className={`relative rounded-full px-4 py-1.5 text-sm whitespace-nowrap transition-colors ${
                selected ? "text-bg" : "text-muted hover:text-fg"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="project-filter-pill"
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-fg"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
              <span className="relative z-10">
                {cat}
                <span className={`ml-1.5 font-mono text-[0.7rem] ${selected ? "opacity-60" : "text-subtle"}`}>
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Card
 * ------------------------------------------------------------------------ */

function StackBadges({ stack, max }: { stack: string[]; max?: number }) {
  const shown = max ? stack.slice(0, max) : stack;
  const rest = max ? stack.length - shown.length : 0;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <li
          key={t}
          className="rounded-md border border-line bg-bg/40 px-2 py-0.5 font-mono text-[0.7rem] text-muted"
        >
          {t}
        </li>
      ))}
      {rest > 0 ? (
        <li className="rounded-md px-1.5 py-0.5 font-mono text-[0.7rem] text-subtle">+{rest}</li>
      ) : null}
    </ul>
  );
}

function ProjectLinks({ project, size = "sm" }: { project: Project; size?: "sm" | "md" }) {
  const cls =
    size === "sm"
      ? "relative z-10 inline-flex h-8 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:border-line-strong hover:text-fg"
      : "";
  if (size === "md") {
    return (
      <div className="flex flex-wrap gap-2">
        {project.links.live ? (
          <MagneticButton href={project.links.live} strength={0.15}>
            Live site <ArrowUpRight size={15} />
          </MagneticButton>
        ) : null}
        {project.links.github ? (
          <MagneticButton href={project.links.github} variant="secondary" strength={0.15}>
            <GitHubIcon size={15} /> Source
          </MagneticButton>
        ) : null}
      </div>
    );
  }
  return (
    <div className="flex gap-2">
      {project.links.live ? (
        <a
          href={project.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          aria-label={`${project.title} live site`}
        >
          Live <ArrowUpRight size={13} />
        </a>
      ) : null}
      {project.links.github ? (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          aria-label={`${project.title} source on GitHub`}
        >
          <GitHubIcon size={13} /> GitHub
        </a>
      ) : null}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col rounded-2xl border border-line bg-card p-6 transition-[border-color,box-shadow,background-color] duration-300 hover:border-line-strong hover:bg-card-hover hover:shadow-[0_0_0_1px_var(--accent-soft),0_20px_60px_-25px_var(--glow)]"
    >
      {/* Soft spotlight that fades in on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(400px_circle_at_50%_0%,var(--accent-soft),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between text-xs text-subtle">
        <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">
          {project.category}
        </span>
        <span className="font-mono">{project.year}</span>
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight">
        {/* Stretched button: the whole card opens the detail modal. */}
        <button
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="text-left after:absolute after:inset-0 after:z-[1] after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
        >
          {project.title}
        </button>
      </h3>
      <p className="relative mt-1 text-sm text-muted">{project.tagline}</p>
      <p className="relative mt-4 flex-1 text-sm leading-relaxed text-subtle">
        {project.description}
      </p>

      <div className="relative mt-6 space-y-5">
        <StackBadges stack={project.stack} max={4} />
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <ProjectLinks project={project} />
          <span className="pointer-events-none flex items-center gap-1 text-xs text-subtle transition-colors group-hover:text-fg">
            Details
            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/* ---------------------------------------------------------------------------
 * Detail modal
 * ------------------------------------------------------------------------ */

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Minimal focus trap: keep Tab inside the dialog.
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-${project.slug}-title`}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-bg-elevated shadow-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-bg-elevated/90 px-6 py-5 backdrop-blur sm:px-8">
          <div>
            <p className="font-mono text-xs text-subtle">
              {project.category} · {project.year}
            </p>
            <h3
              id={`project-${project.slug}-title`}
              className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{project.tagline}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-8 px-6 py-7 sm:px-8">
          <p className="text-xs text-subtle">
            <span className="text-muted">Role:</span> {project.role}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-rose-400">Problem</p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Solution</p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.solution}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium">Key highlights</p>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-muted">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-medium">Tech stack</p>
            <StackBadges stack={project.stack} />
          </div>

          <div className="border-t border-line pt-6">
            <ProjectLinks project={project} size="md" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Section
 * ------------------------------------------------------------------------ */

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Selected work"
        title="Products I've designed, built, and shipped."
        description="A few highlights from SaaS platforms, full-stack builds, and developer tools. Click any card for the full story."
      />

      <Reveal>
        <FilterTabs value={filter} onChange={setFilter} />
      </Reveal>

      <motion.div
        id="projects-grid"
        layout
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpen={() => setSelected(project)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selected ? (
          <ProjectModal
            key={selected.slug}
            project={selected}
            onClose={closeModal}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
