"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function SunIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="8" cy="8" r="2.6" />
      <path d="M8 1.5v1.6M8 12.9v1.6M14.5 8h-1.6M3.1 8H1.5M12.6 3.4l-1.13 1.13M4.53 11.47L3.4 12.6M12.6 12.6l-1.13-1.13M4.53 4.53L3.4 3.4" />
    </svg>
  );
}

function MoonIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13.8 9.6A5.8 5.8 0 1 1 6.4 2.2 4.5 4.5 0 0 0 13.8 9.6Z" />
    </svg>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = document.documentElement.getAttribute("data-theme");
    if (stored === "light" || stored === "dark") setTheme(stored);
  }, []);

  const setActive = (next: Theme) => {
    if (next === theme) return;
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  const optionCls = (isActive: boolean) =>
    `inline-flex items-baseline gap-1.5 smallcaps-tight transition-colors duration-150 cursor-pointer ${
      isActive
        ? "text-[var(--color-text-strong)]"
        : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
    }`;

  const iconCls = (isActive: boolean) =>
    `relative top-[1px] transition-colors ${
      isActive ? "text-[var(--color-ink-red)]" : "text-current opacity-70"
    }`;

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex items-baseline gap-2.5"
    >
      <button
        type="button"
        role="radio"
        aria-checked={theme === "light"}
        onClick={() => setActive("light")}
        className={optionCls(theme === "light")}
        style={
          theme === "light"
            ? { boxShadow: "inset 0 -1.5px 0 var(--color-ink-red)" }
            : undefined
        }
      >
        <span className={iconCls(theme === "light")}>
          <SunIcon />
        </span>
        <span>Light</span>
      </button>

      <span
        className="block w-px h-3 bg-[var(--color-rule-faint)]"
        aria-hidden
      />

      <button
        type="button"
        role="radio"
        aria-checked={theme === "dark"}
        onClick={() => setActive("dark")}
        className={optionCls(theme === "dark")}
        style={
          theme === "dark"
            ? { boxShadow: "inset 0 -1.5px 0 var(--color-ink-red)" }
            : undefined
        }
      >
        <span className={iconCls(theme === "dark")}>
          <MoonIcon />
        </span>
        <span>Dark</span>
      </button>
    </div>
  );
}
