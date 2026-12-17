"use client";

import { useEffect, useRef } from "react";

interface WheelScrollerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * A horizontal scroller that also answers the ordinary (vertical) mouse wheel:
 * scrolling down moves it right until the last item is in view, scrolling up
 * moves it left until the first. At either end the wheel goes back to the page.
 */
export function WheelScroller({ children, ...props }: WheelScrollerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Let real sideways gestures (trackpads, shift+wheel) behave natively.
      if (e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;

      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;

      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? el.clientWidth : 1;
      const delta = e.deltaY * unit;
      const atStart = el.scrollLeft <= 1;
      const atEnd = el.scrollLeft >= max - 1;

      if ((delta > 0 && atEnd) || (delta < 0 && atStart)) return; // hand back to the page

      e.preventDefault();
      el.scrollLeft = Math.min(max, Math.max(0, el.scrollLeft + delta));
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
