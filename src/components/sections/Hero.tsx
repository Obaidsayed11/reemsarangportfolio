import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { Person } from "@/types/portfolio";

interface HeroProps {
  person: Person;
}

export function Hero({ person }: HeroProps) {
  const [first, middle, last] = person.name.split(" ");

  return (
    <div className="relative mx-auto grid max-w-[90rem] grid-cols-1 gap-y-12 px-5 pb-16 pt-28 sm:px-8 md:pt-32 lg:min-h-[min(100svh,62rem)] lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:px-12 lg:pb-20">
      {/* ── Copy ─────────────────────────────── */}
      <div className="lg:col-span-7">
        <p className="intro eyebrow text-muted" style={{ "--i": 0 } as React.CSSProperties}>
          {person.role} <span aria-hidden="true" className="mx-2">·</span> {person.specialisms[0]}
        </p>

        <div className="relative mt-6 sm:mt-8">
          <p
            className="intro script absolute left-[46%] top-[0.15em] z-10 text-[2.6rem] text-cocoa sm:left-[50%] sm:text-6xl lg:left-[52%] lg:top-[0.35em] lg:text-7xl"
            style={{ "--i": 1 } as React.CSSProperties}
            aria-hidden="true"
          >
            {person.greeting.replace(/,.*/, ",")}
          </p>
          <h1
            className="intro display text-[clamp(3.4rem,9.4vw,8.4rem)] uppercase text-ink"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <span className="sr-only">{person.greeting}{" "}</span>
            <span className="block">{first}</span>{" "}
            <span className="block pl-[0.55em]">{middle}</span>{" "}
            <span className="block pl-[1.1em] normal-case italic text-cocoa">{last}</span>
          </h1>
        </div>

        <div
          className="intro mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end lg:mt-14 lg:max-w-2xl"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          <p className="max-w-md text-[1.05rem] leading-relaxed text-muted">{person.intro}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#internship"
              className="group inline-flex items-center gap-3 rounded-full bg-cocoa px-6 py-3 text-sm tracking-wide text-paper transition-colors duration-300 hover:bg-ink"
            >
              See my work
              <ArrowDown
                aria-hidden="true"
                className="size-4 transition-transform duration-500 ease-(--ease-soft) group-hover:translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <a
              href="#contact"
              className="text-sm tracking-wide text-ink underline decoration-ink/30 underline-offset-[6px] transition-colors hover:decoration-ink"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {/* ── Portrait composition ─────────────── */}
      <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none lg:pl-6">
        <div
          aria-hidden="true"
          className="absolute -right-5 top-[14%] bottom-[-6%] w-[78%] bg-linen sm:-right-8 lg:right-[-3rem]"
        />
        <figure className="relative">
          <div className="intro-image relative aspect-[3/4] overflow-hidden rounded-t-full">
            <Image
              src={person.portrait.src}
              alt={person.portrait.alt}
              fill
              preload
              sizes="(min-width: 1024px) 36vw, (min-width: 640px) 26rem, 88vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <figcaption className="absolute -left-3 bottom-10 hidden origin-bottom-left -rotate-90 eyebrow text-[0.62rem] text-muted sm:block lg:-left-6">
            Early childhood · Pre-primary
          </figcaption>
        </figure>

        {/* Stat roundels — echo the reference's "key stats" circles */}
        <ul className="relative -mt-12 flex justify-center gap-3 sm:gap-4 lg:-ml-16 lg:justify-start">
          {person.stats.map((stat, i) => (
            <li
              key={stat.label}
              className="intro flex size-[6.25rem] flex-col items-center justify-center rounded-full bg-mist text-center shadow-[0_10px_30px_-12px_rgb(82_63_56/0.35)] sm:size-28"
              style={{ "--i": 3 + i } as React.CSSProperties}
            >
              <span className="font-serif text-[1.35rem] leading-none text-ink sm:text-2xl">{stat.value}</span>
              <span className="mt-1.5 max-w-[5.5rem] text-[0.6rem] uppercase leading-tight tracking-[0.12em] text-muted">
                {stat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
