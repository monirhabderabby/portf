"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-bg shadow-[0_0_0_1px_var(--line-strong),0_8px_30px_-12px_var(--glow)] hover:opacity-90",
  secondary:
    "border border-line bg-card text-fg backdrop-blur hover:border-line-strong hover:bg-card-hover",
  ghost: "text-muted hover:text-fg",
};

const sizes = {
  sm: "h-9 px-4",
  md: "h-11 px-5",
  lg: "h-12 px-6 text-[0.95rem]",
} as const;

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  /** How strongly the button follows the pointer (0 = off). */
  strength?: number;
  "aria-label"?: string;
}

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
};

/** Pill button with a springy "magnetic" pull toward the cursor. */
export function MagneticButton(props: AnchorProps | ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    strength = 0.3,
  } = props;
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse" || strength === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    className: `${base} ${variants[variant]} ${sizes[size]} ${className}`,
    style: { x: springX, y: springY },
    onPointerMove: handleMove,
    onPointerLeave: reset,
    whileTap: { scale: 0.97 },
    "aria-label": props["aria-label"],
  };

  if (props.href !== undefined) {
    const external = props.external ?? /^https?:/.test(props.href);
    return (
      <motion.a
        {...shared}
        href={props.href}
        onClick={props.onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...shared} type={props.type ?? "button"} onClick={props.onClick}>
      {children}
    </motion.button>
  );
}
