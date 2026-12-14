import Image from "next/image";
import type { Skills as SkillsContent } from "@/types/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface SkillsProps {
  skills: SkillsContent;
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section id="professional-skills" aria-labelledby="skills-heading" className="relative bg-paper">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:gap-x-10 lg:px-12">
        {/* Image panel — split greige block, as in the reference's "brands" slide */}
        <div className="relative order-2 pb-10 lg:sticky lg:top-28 lg:order-1 lg:col-span-5 lg:self-start">
          <div aria-hidden="true" className="absolute inset-y-[10%] left-0 w-2/3 bg-stone/60" />
          <figure className="reveal-image relative ml-[12%] aspect-[4/5] w-[76%] overflow-hidden">
            <Image
              src={skills.image.src}
              alt={skills.image.alt}
              fill
              sizes="(min-width: 1024px) 30vw, 76vw"
              className="object-cover"
            />
          </figure>
          <p className="script absolute -bottom-4 right-0 text-5xl text-cocoa sm:text-6xl" aria-hidden="true">
            made by hand
          </p>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <SectionLabel index="04" className="text-muted">
            What I bring
          </SectionLabel>
          <h2 id="skills-heading" className="reveal mt-8">
            <span className="block font-sans text-[clamp(1.1rem,2vw,1.35rem)] font-semibold uppercase tracking-[0.3em] text-cocoa">
              Professional
            </span>{" "}
            <span className="display mt-2 block text-[clamp(3.2rem,7vw,5.75rem)] text-ink">Skills</span>
          </h2>
          <p className="reveal mt-6 max-w-md leading-relaxed text-muted">{skills.intro}</p>

          <h3 className="eyebrow mt-14 text-[0.7rem] text-ink">Core teaching skills</h3>
          <ul className="reveal mt-6 flex flex-wrap gap-2.5">
            {skills.core.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-cocoa/25 bg-mist px-4 py-2 text-[0.9rem] text-ink transition-colors duration-300 hover:border-cocoa hover:bg-cocoa hover:text-paper"
              >
                {skill}
              </li>
            ))}
          </ul>

          <h3 className="eyebrow mt-16 text-[0.7rem] text-ink">Strengths</h3>
          <ol className="mt-4">
            {skills.strengths.map((strength, i) => (
              <li
                key={strength}
                className="reveal flex items-baseline gap-6 border-b border-ink/12 py-4"
              >
                <span className="w-7 font-serif text-sm italic text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-[1.35rem] leading-snug text-ink sm:text-[1.6rem]">
                  {strength}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
