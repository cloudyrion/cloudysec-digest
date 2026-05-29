import { type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-green/50 focus:shadow-[0_0_10px_var(--glow-focus)] transition-all duration-200 ${className}`}
      {...props}
    />
  );
}
