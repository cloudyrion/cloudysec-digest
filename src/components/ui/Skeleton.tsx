const variantClasses = {
  line: "h-4 w-full",
  card: "h-32 w-full",
  circle: "h-10 w-10 rounded-full",
} as const;

interface SkeletonProps {
  variant?: keyof typeof variantClasses;
  className?: string;
}

export default function Skeleton({ variant = "line", className = "" }: SkeletonProps) {
  return (
    <div
      className={`rounded-lg bg-[var(--color-card)] animate-shimmer ${variantClasses[variant]} ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(90deg, var(--color-card) 0%, var(--glass-subtle) 50%, var(--color-card) 100%)",
        backgroundSize: "200% 100%",
      }}
    />
  );
}
