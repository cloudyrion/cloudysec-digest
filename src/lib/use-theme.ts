"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

/**
 * Reads the current theme from <html data-theme="..."> and updates when it changes.
 * Server-rendered components default to "dark" until hydration.
 */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const read = (): Theme => {
      const t = document.documentElement.getAttribute("data-theme");
      return t === "light" ? "light" : "dark";
    };
    setTheme(read());

    const observer = new MutationObserver(() => setTheme(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return theme;
}
