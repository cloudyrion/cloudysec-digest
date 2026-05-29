interface StatCardProps {
  value: number | string;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="glass rounded-xl p-5 group">
      <div className="text-3xl font-bold text-green tabular-nums group-hover:drop-shadow-[0_0_8px_var(--glow-drop)] transition-all duration-300">
        {value}
      </div>
      <div className="text-xs text-[var(--color-muted)] uppercase tracking-wider mt-1">
        {label}
      </div>
    </div>
  );
}
