import Image from "next/image";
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
              <span className="display block text-[3.4rem] text-ink sm:text-[4.4rem] lg:text-[clamp(2.8rem,4.4vw,4.6rem)]">Education</span>{" "}
              <span className="eyebrow mt-4 block text-[0.8rem] text-cocoa">Qualification</span>
            </h2>
            <p className="reveal mt-8 max-w-xs text-[1.02rem] leading-relaxed text-muted">
              {education.intro}
            </p>

            <aside className="reveal mt-12 hidden max-w-xs bg-linen p-7 lg:block">
              <p className="script text-4xl text-cocoa">{education.aside.title}</p>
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
              <p className="display pt-1 text-[2rem] italic text-olive sm:text-[3.4rem]">
                <span className="sr-only">{q.status === "completed" ? "Completed " : "Expected "}</span>
                {q.year}
              </p>

              <div>
                {q.abbreviation && (
                  <p className="eyebrow text-[0.68rem] text-cocoa">{q.abbreviation}</p>
                )}
                <h3 className="mt-2 font-serif text-[1.45rem] leading-snug text-ink sm:text-[1.85rem]">
                  {q.title}
                </h3>
                <div className="mt-3 text-[0.98rem] text-muted">
                  {q.institution ?? <Placeholder>Institution to be added</Placeholder>}
                </div>
                {q.note && <p className="mt-2 text-sm text-muted">{q.note}</p>}
                <p className="mt-5 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-ink">
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full ${
                      q.status === "completed" ? "bg-cocoa" : "border border-cocoa bg-transparent"
                    }`}
                  />
                  {q.status === "completed" ? "Completed" : "In progress"}
                </p>
              </div>

              {q.logo && (
                <div className="col-start-2 mt-6 sm:col-start-3 sm:mt-0">
                  <Image
                    src={q.logo.src}
                    alt={q.logo.alt}
                    width={88}
                    height={88}
                    className="size-16 rounded-full object-cover grayscale-[35%] sm:size-[5.5rem]"
                  />
                </div>
              )}
            </li>
          ))}
        </ol>

        <aside className="reveal bg-linen p-7 lg:hidden">
          <p className="script text-4xl text-cocoa">{education.aside.title}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{education.aside.body}</p>
        </aside>
      </div>
    </section>
  );
}
