import type { NavItem } from "@/types/portfolio";

interface SiteFooterProps {
  name: string;
  year: number;
  items: NavItem[];
}

export function SiteFooter({ name, year, items }: SiteFooterProps) {
  return (
    <footer className="bg-ink text-paper/70">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <p className="font-serif text-sm uppercase tracking-[0.3em] text-paper">{name}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem]">
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-[0.75rem] tracking-wide">
          © {year} {name}
        </p>
      </div>
    </footer>
  );
}
