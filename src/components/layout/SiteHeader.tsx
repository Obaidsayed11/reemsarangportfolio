"use client";

import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/types/portfolio";

interface SiteHeaderProps {
  items: NavItem[];
  brand: string;
  email: string;
}

/**
 * The only client component on the page:
 *  - tracks the section in view (for the active link),
 *  - adds a backdrop once the page scrolls,
 *  - runs the mobile menu on a native <dialog> (focus trap + Esc for free).
 */
export function SiteHeader({ items, brand, email }: SiteHeaderProps) {
  const [active, setActive] = useState(items[0]?.id);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [items]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled ? "bg-paper/90 shadow-[0_1px_0_rgb(82_63_56/0.12)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-[1rem] font-semibold tracking-tight text-ink"
          aria-label={`${brand} — back to top`}
        >
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-cocoa text-[0.7rem] font-semibold tracking-normal text-paper transition-colors group-hover:bg-clay">
            RS
          </span>
          {brand}
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-9">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative py-2 text-[0.8rem] tracking-[0.06em] transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-cocoa transition-transform duration-500 ease-(--ease-soft) ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          className="-mr-2 flex items-center gap-3 p-2 lg:hidden"
        >
          <span className="eyebrow text-[0.65rem]">Menu</span>
          <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
            <span className="h-px w-full bg-ink" />
            <span className="h-px w-2/3 self-end bg-ink" />
          </span>
        </button>
      </div>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => (document.documentElement.style.overflow = "")}
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink backdrop:bg-ink/30 lg:hidden"
      >
        <div className="grain flex h-full flex-col px-6 pb-10 pt-5 sm:px-10">
          <div className="flex items-center justify-between">
            <span className="text-[1rem] font-semibold tracking-tight">{brand}</span>
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-2 flex items-center gap-3 p-2"
              autoFocus
            >
              <span className="eyebrow text-[0.65rem]">Close</span>
              <span aria-hidden="true" className="relative block size-5">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-ink" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-ink" />
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-12 flex-1">
            <ol className="space-y-1">
              {items.map((item, i) => (
                <li key={item.id} className="menu-item" style={{ "--i": i } as React.CSSProperties}>
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    aria-current={active === item.id ? "location" : undefined}
                    className="flex items-baseline gap-4 border-b border-ink/10 py-3.5"
                  >
                    <span className="w-6 text-xs font-light text-clay">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[1.55rem] font-semibold leading-tight tracking-tight sm:text-4xl ${
                        active === item.id ? "text-clay" : ""
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 flex items-end justify-between gap-6">
            <p className="script text-4xl text-clay" aria-hidden="true">
              Reem
            </p>
            <a href={`mailto:${email}`} className="text-sm text-muted underline underline-offset-4">
              {email}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
