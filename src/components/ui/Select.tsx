import { type SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export default function Select({ className = "", children, ...props }: SelectProps) {
  return (
    <select
      className={`w-full appearance-none bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-lg px-3.5 py-2.5 text-sm text-[var(--color-text)] focus:outline-none focus:border-green/50 focus:shadow-[0_0_10px_var(--glow-focus)] transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
