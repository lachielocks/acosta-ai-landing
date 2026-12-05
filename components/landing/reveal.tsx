"use client";

import { type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";

type RevealProps = {
  children: ReactNode;
  className?: string;
  hiddenClassName?: string;
  visibleClassName?: string;
  delayMs?: number;
  durationClassName?: string;
};

const REDUCE_MOTION =
  "motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-0 motion-reduce:scale-100 motion-reduce:transition-none";

export function Reveal({
  children,
  className,
  hiddenClassName = "opacity-0 translate-y-8 scale-[0.98] md:blur-md",
  visibleClassName = "opacity-100 translate-y-0 blur-0 scale-100",
  delayMs = 0,
  durationClassName = "duration-1000",
}: RevealProps) {
  const { ref, isVisible } = useReveal();

  const style: CSSProperties | undefined =
    delayMs > 0
      ? ({ ["--reveal-delay"]: `${delayMs}ms` } as CSSProperties)
      : undefined;

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all",
        durationClassName,
        REDUCE_MOTION,
        delayMs > 0 && "[transition-delay:0ms] md:[transition-delay:var(--reveal-delay)]",
        isVisible ? visibleClassName : hiddenClassName,
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}
