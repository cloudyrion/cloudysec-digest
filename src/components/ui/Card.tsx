interface CardProps {
  title?: string;
  glow?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function Card({ title, glow, children, className = "" }: CardProps) {
  return (
    <div
      className={`glass glass-hover rounded-xl transition-all duration-300 p-6 ${glow ? "glow-green" : ""} ${className}`}
    >
      {title && (
        <h3 className="text-xs font-medium uppercase tracking-wider text-green/70 mb-4">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
