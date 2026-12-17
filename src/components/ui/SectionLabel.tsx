interface SectionLabelProps {
  index: string;
  children: React.ReactNode;
  className?: string;
}

/** Small numbered eyebrow that opens each chapter of the page. */
export function SectionLabel({ index, children, className = "" }: SectionLabelProps) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span className="flex h-7 min-w-7 items-center justify-center rounded-full border border-current/30 px-2 text-[0.62rem] tracking-[0.08em]">
        {index}
      </span>
      <span>{children}</span>
    </p>
  );
}
