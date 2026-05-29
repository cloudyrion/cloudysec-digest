interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <div
      className={`text-[10px] font-medium uppercase tracking-[1.5px] text-[var(--color-muted)] ${className}`}
    >
      {children}
    </div>
  );
}
