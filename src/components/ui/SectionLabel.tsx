interface SectionLabelProps {
  index: string;
  children: React.ReactNode;
  className?: string;
}

/** Small numbered eyebrow that opens each chapter of the page. */
export function SectionLabel({ index, children, className = "" }: SectionLabelProps) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${className}`}>
      <span className="font-serif text-sm italic tracking-normal normal-case">{index}</span>
      <span aria-hidden="true" className="hairline w-10" />
      <span>{children}</span>
    </p>
  );
}
