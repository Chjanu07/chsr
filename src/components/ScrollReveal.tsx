"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface Props {
  children: ReactNode;
  variant?: "section" | "hero";
  distance?: number;
  delay?: number;
  className?: string;
}

const SPRING = { stiffness: 150, damping: 24, mass: 0.35 };

function HeroReveal({
  children,
  distance = 22,
  delay = 0,
  className = "",
}: Omit<Props, "variant">) {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, SPRING);
  const y = useTransform(smoothY, [0, 360], [0, -distance]);
  const opacity = useTransform(smoothY, [0, 360], [1, 0.12]);

  return (
    <motion.div
      style={{ y, opacity }}
      className={`relative will-change-transform ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: Math.round(distance * 0.7) }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function SectionReveal({
  children,
  distance = 28,
  className = "",
}: Omit<Props, "variant" | "delay">) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.96", "end 0.08"],
  });
  const smooth = useSpring(scrollYProgress, SPRING);

  const y = useTransform(
    smooth,
    [0, 0.24, 0.82, 1],
    [distance, 0, 0, -Math.round(distance * 0.65)],
  );
  const opacity = useTransform(smooth, [0, 0.22, 0.84, 1], [0.05, 1, 1, 0.15]);

  return (
    <div ref={ref} className={`relative -my-3 overflow-clip py-3 ${className}`}>
      <motion.div style={{ y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollReveal({
  children,
  variant = "section",
  distance,
  delay = 0,
  className = "",
}: Props) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  if (variant === "hero") {
    return (
      <HeroReveal distance={distance} delay={delay} className={className}>
        {children}
      </HeroReveal>
    );
  }
  return (
    <SectionReveal distance={distance} className={className}>
      {children}
    </SectionReveal>
  );
}
