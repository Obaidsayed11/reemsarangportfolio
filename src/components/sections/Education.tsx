import Image from "next/image";
import { Check, GraduationCap } from "lucide-react";
import type { Education as EducationContent } from "@/types/portfolio";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface EducationProps {
  education: EducationContent;
}

export function Education({ education }: EducationProps) {
  return (
    <section
      id="education-qualification"
      aria-labelledby="education-heading"
      className="relative scroll-mt-4 bg-paper"
    >
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:gap-x-10 lg:px-12">
        {/* Sticky heading column */}
        <header className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="02" className="text-muted">
              Learning
            </SectionLabel>
            <h2 id="education-heading" className="reveal mt-8">
              <span className="display block text-[3.2rem] text-ink sm:text-[4.2rem] lg:text-[clamp(2.6rem,3.8vw,4rem)]">Education</span>{" "}
              <span className="script mt-1 block text-[2.2rem] text-clay sm:text-[2.8rem] lg:text-[clamp(1.9rem,2.8vw,2.9rem)]">qualification</span>
            </h2>
            <p className="reveal mt-8 max-w-xs text-[1.02rem] leading-relaxed text-muted">
              {education.intro}
            </p>

            <aside className="reveal mt-12 hidden max-w-xs rounded-[1.5rem] bg-linen p-7 lg:block">
              <p className="script text-[1.9rem] text-cocoa">{education.aside.title}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{education.aside.body}</p>
            </aside>
          </div>
        </header>

        {/* Ledger */}
        <ol className="lg:col-span-8 lg:col-start-5">
          {education.qualifications.map((q) => (
            <li
              key={q.title}
              className="reveal grid grid-cols-[4.5rem_1fr] gap-x-5 border-t border-ink/15 py-10 last:border-b sm:grid-cols-[8.5rem_1fr_auto] sm:gap-x-10 md:py-12"
            >
              <p className="pt-1 text-[1.8rem] font-light leading-none tracking-[-0.04em] text-clay sm:text-[2.9rem]">
                <span className="sr-only">{q.status === "completed" ? "Completed " : "Expected "}</span>
                {q.year}
              </p>

              <div>
                {q.abbreviation && (
                  <p className="eyebrow text-[0.68rem] text-cocoa">{q.abbreviation}</p>
                )}
                <h3 className="mt-2 text-[1.3rem] font-semibold leading-snug tracking-tight text-ink sm:text-[1.6rem]">
                  {q.title}
                </h3>
                <div className="mt-3 text-[0.98rem] text-muted">
                  {q.institution ?? <Placeholder>Institution name coming soon</Placeholder>}
                </div>
                {q.note && <p className="mt-2 text-sm text-muted">{q.note}</p>}
                {q.status === "in-progress" ? (
                  <p className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-cocoa py-1.5 pl-3 pr-4 text-[0.68rem] uppercase tracking-[0.18em] text-paper">
                    <span aria-hidden="true" className="relative flex size-2">
                      <span className="absolute inline-flex size-full rounded-full bg-linen opacity-70 motion-safe:animate-ping" />
                      <span className="relative inline-flex size-2 rounded-full bg-linen" />
                    </span>
                    Currently pursuing
                  </p>
                ) : (
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-cocoa/30 py-1.5 pl-2.5 pr-4 text-[0.68rem] uppercase tracking-[0.18em] text-cocoa">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={2} />
                    Completed
                  </p>
                )}
              </div>

              <div className="col-start-2 mt-6 sm:col-start-3 sm:mt-0">
                {q.logo ? (
                  <Image
                    src={q.logo.src}
                    alt={q.logo.alt}
                    width={88}
                    height={88}
                    className="size-16 rounded-full object-cover grayscale-[35%] sm:size-[5.5rem]"
                  />
                ) : (
                  /* PLACEHOLDER — add `logo` to this qualification in portfolio.ts */
                  <div className="flex size-16 flex-col items-center justify-center gap-1 rounded-full border border-dashed border-cocoa/35 text-center text-muted sm:size-[5.5rem]">
                    <GraduationCap aria-hidden="true" className="size-4 sm:size-5" strokeWidth={1.25} />
                    <span className="text-[0.5rem] uppercase leading-tight tracking-[0.14em] sm:text-[0.55rem]">
                      Logo
                      <br />
                      soon
                    </span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>

        <aside className="reveal rounded-[1.5rem] bg-linen p-7 lg:hidden">
          <p className="script text-[1.9rem] text-cocoa">{education.aside.title}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{education.aside.body}</p>
        </aside>
      </div>
    </section>
  );
}
