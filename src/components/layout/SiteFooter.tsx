import { ArrowUp } from "lucide-react";
import type { NavItem } from "@/types/portfolio";

interface SiteFooterProps {
  name: string;
  year: number;
  items: NavItem[];
}

export function SiteFooter({ name, year, items }: SiteFooterProps) {
  const words = name.split(" ");
  const last = words.pop();

  return (
    <footer className="overflow-hidden bg-ink text-paper/70">
      <div className="mx-auto max-w-[90rem] px-5 pt-16 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-10 border-b border-paper/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:flex sm:flex-wrap sm:gap-x-8">
              {items.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-paper">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#home"
            className="group inline-flex w-fit items-center gap-3 text-sm text-paper transition-colors hover:text-linen"
          >
            Back to top
            <span className="flex size-9 items-center justify-center rounded-full border border-paper/25 transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-1">
              <ArrowUp aria-hidden="true" className="size-4" strokeWidth={1.5} />
            </span>
          </a>
        </div>

        {/* Oversized closing wordmark */}
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap pb-2 pt-10 text-[clamp(2rem,8.2vw,8.2rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-linen "
        >
          {words.join(" ")} <span className="font-light italic">{last}</span>
        </p>

        <p className="pb-8 pt-4 text-xs tracking-wide">
          © {year} {name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
