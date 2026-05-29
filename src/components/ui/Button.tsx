'use client';

import { type ButtonHTMLAttributes } from "react";

const variants = {
  primary:
    "bg-green text-[var(--color-navy)] font-semibold hover:shadow-[0_0_20px_var(--glow-strong)] active:scale-[0.98]",
  outline:
    "bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--color-text)] hover:border-green/50 hover:text-green",
  danger:
    "bg-red/80 text-white hover:bg-red",
} as const;

const sizes = {
  default: "px-4 py-2 text-sm",
  sm: "px-3 py-1.5 text-xs",
} as const;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  size = "default",
  className = "",
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
