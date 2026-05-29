const variants = {
  green: "bg-green/15 text-green hover:bg-green/25",
  gold: "bg-gold/15 text-gold hover:bg-gold/25",
  red: "bg-red/15 text-red hover:bg-red/25",
  muted: "bg-white/5 text-[var(--color-muted)] hover:bg-white/10",
} as const;

interface BadgeProps {
  variant?: keyof typeof variants;
  children: React.ReactNode;
  className?: string;
}

export default function Badge({
  variant = "green",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
