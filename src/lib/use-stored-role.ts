"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "cloudyrion-reader-role";

export function getStoredRole(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredRole(slug: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, slug);
  } catch {
    // localStorage unavailable (private browsing, etc.)
  }
}

export function clearStoredRole(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function useStoredRole() {
  const [storedRole, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(getStoredRole());
  }, []);

  const save = (slug: string) => {
    setStoredRole(slug);
    setRole(slug);
  };

  const clear = () => {
    clearStoredRole();
    setRole(null);
  };

  return { storedRole, save, clear };
}
