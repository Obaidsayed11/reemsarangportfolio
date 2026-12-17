import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Person } from "@/types/portfolio";

interface HeroProps {
  person: Person;
}

export function Hero({ person }: HeroProps) {
  const words = person.name.split(" ");
  const last = words.pop();
  const firstLine = words.join(" ");

  return (
    <div className="relative">
      <div className="relative mx-auto grid max-w-[90rem] grid-cols-1 gap-y-14 px-5 pb-16 pt-28 sm:px-8 md:pt-32 lg:min-h-[min(100svh,58rem)] lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:px-12 lg:pb-20">
        {/* ── Copy ─────────────────────────────── */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p
            className="intro inline-flex w-fit items-center gap-2.5 rounded-full border border-cocoa/15 bg-mist/70 py-1.5 pl-2 pr-4 text-[0.72rem] font-medium tracking-wide text-cocoa"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <span className="size-2 rounded-full bg-clay" aria-hidden="true" />
            {person.role} · {person.specialisms[0]}
          </p>

          <h1 className="intro mt-8 text-ink" style={{ "--i": 1 } as React.CSSProperties}>
            <span className="script block text-[clamp(1.4rem,2.4vw,2rem)] text-clay">
              {person.greeting}
            </span>{" "}
            <span className="display mt-3 block text-[clamp(2.7rem,6.6vw,6.2rem)]">{firstLine}</span>{" "}
            <span className="script block pl-[0.06em] text-[clamp(2.9rem,7vw,6.6rem)] leading-[1.02] text-cocoa">
              {last}
            </span>
          </h1>

          <div
            className="intro mt-9 max-w-xl"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <p className="text-[1.05rem] leading-[1.8] text-muted">{person.intro}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-4">
              <a
                href="#internship"
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-3.5 pl-6 pr-3.5 text-sm font-medium text-paper transition-colors duration-300 hover:bg-cocoa"
              >
                See my work
                <span className="flex size-7 items-center justify-center rounded-full bg-paper/15 transition-transform duration-500 ease-(--ease-soft) group-hover:translate-y-0.5">
                  <ArrowDown aria-hidden="true" className="size-3.5" strokeWidth={2} />
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-ink"
              >
                Get in touch
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>

        {/* ── Portrait: arch window, figure fades into its base ── */}
        <div className="relative mx-auto w-full max-w-[24rem] sm:max-w-[27rem] lg:col-span-5 lg:max-w-[30rem]">
          <figure className="relative aspect-[4/5]">
            {/* offset outline */}
            <div
              aria-hidden="true"
              className="intro absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-t-full border border-cocoa/25"
              style={{ "--i": 2 } as React.CSSProperties}
            />
            {/* the arch */}
            <div className="intro-image absolute inset-0 overflow-hidden rounded-t-full bg-olive shadow-[0_40px_80px_-40px_rgb(43_36_33/0.6)]">
              <div aria-hidden="true" className="grain absolute inset-0 opacity-60" />
              <div
                aria-hidden="true"
                className="absolute inset-x-[10%] top-[8%] bottom-0 rounded-t-full border border-paper/15"
              />
              <Image
                src={person.cutout.src}
                alt={person.cutout.alt}
                width={person.cutout.width}
                height={person.cutout.height}
                preload
                sizes="(min-width: 1024px) 34rem, (min-width: 640px) 30rem, 96vw"
                className="absolute bottom-[7%] left-1/2 w-[112%] max-w-none -translate-x-1/2"
              />
            </div>
          </figure>

          {/* Stats — a single row overlapping the arch's base */}
          <ul className="relative z-10 mx-auto -mt-12 flex w-[94%] justify-between gap-2.5 sm:gap-3">
            {person.stats.map((stat, i) => (
              <li
                key={stat.label}
                className="intro flex flex-1 flex-col rounded-2xl bg-mist px-3 py-3.5 shadow-[0_18px_40px_-18px_rgb(43_36_33/0.45)] sm:px-4"
                style={{ "--i": 3 + i } as React.CSSProperties}
              >
                <span className="text-[1.1rem] font-semibold leading-none tracking-tight text-ink sm:text-[1.4rem]">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-[0.68rem] leading-snug text-muted">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
