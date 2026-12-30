import { Clock, Gauge, Layers, MapPin, Sparkles, Users } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { LocalTime } from "@/components/ui/LocalTime";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolio, type FocusIcon } from "@/data/portfolio";

const { profile, metrics, focusAreas } = portfolio;

const focusIcons: Record<FocusIcon, ComponentType<{ size?: number; className?: string }>> = {
  layers: Layers,
  users: Users,
  gauge: Gauge,
  sparkles: Sparkles,
};

function Card({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="h-full rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-line-strong sm:p-7">
        {children}
      </div>
    </Reveal>
  );
}

export function AboutBento() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="About"
        title="Engineer first, leader by practice."
        description="A quick snapshot of who I am, where I work from, and what I focus on."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Bio */}
        <Card className="sm:col-span-2 lg:row-span-2">
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-gradient-to-br from-indigo-500/25 to-sky-400/10 text-lg font-semibold">
                {profile.shortName}
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{profile.name}</h3>
                <p className="text-sm text-muted">{profile.role}</p>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted text-pretty">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Card>

        {/* Location / timezone */}
        <Card className="sm:col-span-2" delay={0.05}>
          <div className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={15} className="text-accent" /> Based in
              </p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{profile.location}</p>
              <p className="mt-1 text-sm text-subtle">
                Working remotely with teams worldwide
              </p>
            </div>
            <div className="rounded-xl border border-line bg-bg/40 px-4 py-3">
              <p className="flex items-center gap-1.5 text-xs text-subtle">
                <Clock size={13} /> Local time · {profile.timezoneLabel}
              </p>
              <p className="mt-1 text-xl text-fg">
                <LocalTime timezone={profile.timezone} />
              </p>
            </div>
          </div>
        </Card>

        {/* Metrics */}
        {metrics.map((m, i) => (
          <Card
            key={m.label}
            delay={0.08 + i * 0.05}
            className={i === metrics.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}
          >
            <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{m.value}</p>
            <p className="mt-3 text-sm font-medium">{m.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-subtle">{m.description}</p>
          </Card>
        ))}

        {/* Focus areas */}
        <Card className="sm:col-span-2 lg:col-span-3" delay={0.2}>
          <p className="text-sm text-muted">Core focus areas</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {focusAreas.map((f) => {
              const Icon = focusIcons[f.icon];
              return (
                <li key={f.title} className="flex gap-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-accent-soft text-accent">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{f.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-subtle">{f.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </section>
  );
}
