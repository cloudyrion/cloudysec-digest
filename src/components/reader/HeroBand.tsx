"use client";

import { useTheme } from "@/lib/use-theme";

export type HeroGradient = {
  dark: [string, string];
  light: [string, string];
};

interface HeroBandProps {
  kicker?: React.ReactNode;
  headline: React.ReactNode;
  dek?: React.ReactNode;
  meta?: React.ReactNode;
  /** Gradient pair, typically resolved via getCategoryEntry(category).gradient. */
  gradient: HeroGradient;
  size?: "sm" | "lg";
  actions?: React.ReactNode;
}

export default function HeroBand({
  kicker,
  headline,
  dek,
  meta,
  gradient,
  size = "lg",
  actions,
}: HeroBandProps) {
  const theme = useTheme();
  const [from, to] = gradient[theme];
  const scrim =
    theme === "light"
      ? "linear-gradient(to top right, rgba(0,0,0,0.3), transparent 65%), "
      : "";

  const heightCls = size === "lg" ? "min-h-[280px]" : "min-h-[140px]";
  const headlineCls =
    size === "lg"
      ? "font-serif text-[40px] sm:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.5px]"
      : "font-serif text-[28px] sm:text-[32px] leading-[1.08] tracking-[-0.3px]";

  return (
    <section
      className={`relative overflow-hidden rounded-lg ${heightCls} hero-band-texture text-white px-6 sm:px-10 py-8 flex flex-col justify-end animate-fade-in`}
      style={{ backgroundImage: `${scrim}linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
    >
      <div className="relative z-10 max-w-[820px]">
        {kicker && (
          <div className="text-[10px] font-medium uppercase tracking-[2px] opacity-90 mb-3">
            {kicker}
          </div>
        )}
        <h1 className={`${headlineCls} text-white`}>{headline}</h1>
        {dek && (
          <p className="mt-3 text-base sm:text-lg text-white/85 max-w-[640px]">
            {dek}
          </p>
        )}
        {meta && (
          <div className="mt-4 text-xs text-white/80 flex flex-wrap items-center gap-3">
            {meta}
          </div>
        )}
        {actions && (
          <div className="mt-5 flex flex-wrap items-center gap-3">{actions}</div>
        )}
      </div>
    </section>
  );
}
