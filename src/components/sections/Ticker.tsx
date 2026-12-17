interface TickerProps {
  items: string[];
}

/**
 * A slow, looping band of teaching specialisms between the hero and About.
 * Pure CSS; it stops (and wraps) for prefers-reduced-motion users.
 */
export function Ticker({ items }: TickerProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="ticker-row flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-[1.05rem] font-medium tracking-tight sm:px-9 sm:text-xl">{item}</span>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-clay" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ticker overflow-hidden border-y border-paper/10 bg-ink py-5 text-paper sm:py-6">
      <div className="ticker-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
