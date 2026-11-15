import type { ReactNode } from "react";

import { Container } from "./Container";

interface SectionProps {
  children: ReactNode;
  variant?: "base" | "surface";
  /** Tighter vertical padding, for rows that shouldn't feel airy. */
  compact?: boolean;
  className?: string;
}

export function Section({
  children,
  variant = "base",
  compact = false,
  className = "",
}: SectionProps) {
  const palette = variant === "surface" ? "bg-surface" : "bg-navy";

  return (
    <section className={`${palette} ${className}`}>
      <Container className={compact ? "py-10 md:py-14" : "py-16 md:py-24"}>{children}</Container>
    </section>
  );
}
