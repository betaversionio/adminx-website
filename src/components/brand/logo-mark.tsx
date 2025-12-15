"use client";

import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  // Uses the provided PNG as a mask so the color follows current text color / theme.
  return (
    <span
      className={cn("inline-block h-8 w-8 bg-current", className)}
      style={{
        WebkitMaskImage: "url('/logo-mark.png')",
        maskImage: "url('/logo-mark.png')",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
      aria-hidden
    />
  );
}
