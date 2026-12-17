import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Internship as InternshipContent } from "@/types/portfolio";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WheelScroller } from "@/components/ui/WheelScroller";

interface InternshipProps {
  internship: InternshipContent;
}

/* Gentle "pinned to the wall" tilt for the lesson-plan row (md and up). */
const tilt = [
  "md:-rotate-3",
  "md:rotate-[1.5deg] md:translate-y-8",
  "md:-rotate-[1.5deg] md:translate-y-2",
  "md:rotate-3 md:translate-y-10",
];

export function Internship({ internship }: InternshipProps) {
  const { placements, experience, teachingAids, lessonPlans } = internship;

  return (
    <section id="internship" aria-labelledby="internship-heading" className="relative bg-linen">
      {/* ── Opening ─────────────────────────────────────── */}
      <div className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 md:pt-32 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <SectionLabel index="03" className="text-muted">
              In the classroom
            </SectionLabel>
            <h2
              id="internship-heading"
              className="reveal display mt-8 text-[clamp(3rem,8.4vw,7.4rem)] text-ink"
            >
              Intern<span className="script tracking-[-0.04em] text-clay">ship</span>
            </h2>
          </div>
          <p className="reveal max-w-md text-[1.05rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9 lg:pb-4">
            {internship.intro}
          </p>
        </div>

        {/* Practice-teaching placements */}
        <div className="mt-16 py-8 md:mt-20">
          {/* <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="eyebrow text-[0.7rem] text-cocoa">Practice-teaching placements</h3>
            {placements.length === 0 && (
              <Placeholder className="text-muted">Schools, dates &amp; lessons to be added</Placeholder>
            )}
          </div> */}
          {placements.length > 0 && (
            <ul className="mt-8 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {placements.map((p) => (
                <li key={p.school}>
                  <p className="text-xl font-semibold tracking-tight text-ink">{p.school}</p>
                  <p className="mt-1 text-sm text-muted">{p.period}</p>
                  <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-muted">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Classroom experience */}
        <div className="grid gap-16 py-20 md:grid-cols-2 md:gap-x-14 md:py-24 lg:gap-x-24">
          {experience.map((job, i) => (
            <article key={job.role} className="reveal">
              <p className="text-sm font-light italic text-muted">
                {i === 0 ? "Experience" : "Earlier"}
                <span aria-hidden="true"> — {String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3 className="mt-4 text-[1.5rem] font-semibold leading-tight tracking-tight text-ink sm:text-[1.8rem]">
                {job.role}
              </h3>
              <p className="eyebrow mt-4 text-[0.66rem] text-cocoa">
                {job.organisation} <span aria-hidden="true">·</span> {job.period}
              </p>
              <ul className="mt-7 space-y-3.5 text-[0.98rem] leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point} className="grid grid-cols-[1.25rem_1fr]">
                    <span aria-hidden="true" className="mt-[0.75em] h-px w-2.5 bg-cocoa/60" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* ── Teaching aids band ─────────────────────────────── */}
      <div className="bg-olive text-paper">
        <div className="mx-auto max-w-[90rem] px-5 pt-20 sm:px-8 md:pt-24 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="reveal relative">
              <span className="display block text-[clamp(2.4rem,5.6vw,4.4rem)]">
                Teaching
              </span>{" "}
              <span className="script block pl-[1.6em] text-[clamp(2.4rem,5.6vw,4.4rem)] text-linen">
                aids
              </span>
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-paper/80">
              Hand-made resources for literacy, numeracy, science and the world around us.
              <span className="mt-3 flex items-center gap-2 eyebrow text-[0.62rem] text-paper">
                Scroll to browse <ArrowRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              </span>
            </p>
          </div>
        </div>

        <WheelScroller
          role="region"
          aria-label="Teaching aids gallery"
          tabIndex={0}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory items-end overscroll-x-contain md:snap-none gap-5 overflow-x-auto scroll-px-5 px-5 pb-20 sm:scroll-px-8 sm:px-8 md:gap-7 md:pb-24 lg:scroll-px-12 lg:px-12 xl:[padding-inline:max(3rem,calc((100vw-87rem)/2))]"
        >
          {teachingAids.map((aid, i) => (
            <figure key={aid.src} className="group shrink-0 snap-start">
              {/* Full image, never cropped: width follows the aid's own shape,
                  capped so wide charts shrink on phones instead of being cut */}
              <div
                style={
                  {
                    aspectRatio: `${aid.width} / ${aid.height}`,
                    "--r": aid.width / aid.height,
                  } as React.CSSProperties
                }
                className="relative w-[min(86vw,calc(var(--h)*var(--r)))] overflow-hidden rounded-2xl bg-cocoa/30 [--h:21rem] sm:[--h:24rem] lg:[--h:27rem]"
              >
                <Image
                  src={aid.src}
                  alt={aid.alt}
                  fill
                  sizes={`(min-width: 1024px) ${Math.round((27 * aid.width) / aid.height)}rem, (min-width: 640px) ${Math.round((24 * aid.width) / aid.height)}rem, 86vw`}
                  className="object-contain transition-transform duration-[1.2s] ease-(--ease-soft) group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline gap-3 border-t border-paper/25 pt-3">
                <span className="text-xs font-light text-paper/70">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.95rem] tracking-wide">{aid.caption}</span>
              </figcaption>
            </figure>
          ))}
        </WheelScroller>
      </div>

      {/* ── Lesson plans ───────────────────────────────────── */}
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:px-12">
        <div className="lg:col-span-4">
          <h3 className="reveal">
            <span className="script block text-3xl text-clay sm:text-4xl">Best</span>{" "}
            <span className="display mt-1 block text-[clamp(2.4rem,4.4vw,3.6rem)] text-ink">Lesson Plans</span>
          </h3>
          <p className="reveal mt-6 max-w-sm leading-relaxed text-muted">{lessonPlans.intro}</p>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-4 md:pb-10 lg:col-span-8">
          {lessonPlans.images.map((plan, i) => (
            <li
              key={plan.src}
              className={`reveal transition-[rotate,translate] duration-700 ease-(--ease-soft) md:hover:rotate-0 ${tilt[i % tilt.length]}`}
            >
              <figure>
                <div className="relative aspect-[5/8] overflow-hidden rounded-md bg-mist p-1.5 shadow-[0_24px_40px_-24px_rgb(43_36_33/0.45)]">
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={plan.src}
                      alt={plan.alt}
                      fill
                      sizes="(min-width: 1024px) 15vw, (min-width: 768px) 22vw, 46vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                  {plan.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
