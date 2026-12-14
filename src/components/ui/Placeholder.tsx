interface PlaceholderProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Visibly marks content that still needs to be supplied.
 * Search the codebase for "PLACEHOLDER" to find every spot to update.
 */
export function Placeholder({ children, className = "" }: PlaceholderProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-dashed border-current/40 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] opacity-80 ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current/50" />
      <span>
        <span className="sr-only">Placeholder: </span>
        {children}
      </span>
    </span>
  );
}
