"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface GlowingEffectProps {
  blur?: number;
  borderWidth?: number;
  spread?: number;
  proximity?: number;
  variant?: "default" | "white";
  glow?: boolean;
  disabled?: boolean;
  className?: string;
}

export const GlowingEffect = ({
  blur = 0,
  borderWidth = 1,
  spread = 20,
  proximity = 64,
  variant = "default",
  glow = false,
  disabled = false,
  className,
}: GlowingEffectProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      container.style.setProperty("--glow-x", `${x}px`);
      container.style.setProperty("--glow-y", `${y}px`);
      container.style.setProperty("--glow-opacity", "1");
    };

    const handleMouseLeave = () => {
      container.style.setProperty("--glow-opacity", "0");
    };

    const parent = container.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
      parent.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [disabled]);

  const gradientColors =
    variant === "white"
      ? "rgba(255,255,255,0.8), rgba(255,255,255,0.4), transparent"
      : "rgba(44,109,255,0.8), rgba(44,109,255,0.5), rgba(100,140,255,0.3), transparent";

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300",
        className
      )}
      style={
        {
          "--glow-x": "50%",
          "--glow-y": "50%",
          "--glow-opacity": glow ? "1" : "0",
          "--glow-spread": `${spread}deg`,
          "--glow-blur": `${blur}px`,
          "--border-width": `${borderWidth}px`,
          opacity: "var(--glow-opacity)",
          background: `
            radial-gradient(
              ${proximity * 2}px circle at var(--glow-x) var(--glow-y),
              ${gradientColors}
            )
          `,
          mask: `
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0)
          `,
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "var(--border-width)",
          filter: `blur(var(--glow-blur))`,
        } as React.CSSProperties
      }
    />
  );
};
