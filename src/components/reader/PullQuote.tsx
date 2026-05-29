interface PullQuoteProps {
  children: React.ReactNode;
  attribution?: string;
}

export default function PullQuote({ children, attribution }: PullQuoteProps) {
  return (
    <aside className="my-12 max-w-[52ch] mx-auto relative">
      <div className="rule-strong w-16 mx-auto mb-6" aria-hidden />
      <blockquote
        className="display-lg italic text-center text-[var(--color-text-strong)] leading-snug"
        style={{ fontStyle: "italic", quotes: '"“" "”"' }}
      >
        <span aria-hidden className="absolute -top-3 left-1/2 -translate-x-1/2 text-[var(--color-ink-red)] text-3xl select-none" style={{ fontFamily: "var(--font-display)" }}>
          ❝
        </span>
        {children}
      </blockquote>
      {attribution && (
        <div className="text-center mt-5 smallcaps text-[10px] text-[var(--color-muted)]">
          — {attribution}
        </div>
      )}
      <div className="rule-strong w-16 mx-auto mt-6" aria-hidden />
    </aside>
  );
}
