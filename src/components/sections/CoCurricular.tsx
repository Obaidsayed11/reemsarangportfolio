import Image from "next/image";
import type { CoCurricular as CoCurricularContent } from "@/types/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface CoCurricularProps {
  content: CoCurricularContent;
}

/* Editorial collage slots. Order matches content.gallery.
   Row 1: three portraits, the middle one dropped for rhythm.
   Row 2: portrait + wide. Row 3: full-bleed group photo. */
const slots = [
  { cell: "col-span-2 lg:col-span-4", ratio: "aspect-[4/5] lg:aspect-[3/4]", sizes: "(min-width:1024px) 30vw, 100vw" },
  { cell: "col-span-1 lg:col-span-4 lg:mt-20", ratio: "aspect-[3/5] lg:aspect-[3/4]", sizes: "(min-width:1024px) 30vw, 50vw" },
  { cell: "col-span-1 lg:col-span-4", ratio: "aspect-[3/5] lg:aspect-[3/4]", sizes: "(min-width:1024px) 30vw, 50vw" },
  { cell: "col-span-2 lg:col-span-4", ratio: "aspect-[4/5]", sizes: "(min-width:1024px) 30vw, 100vw" },
  { cell: "col-span-2 lg:col-span-8", ratio: "aspect-[4/3] lg:aspect-[16/10]", sizes: "(min-width:1024px) 62vw, 100vw" },
  { cell: "col-span-2 lg:col-span-12", ratio: "aspect-[16/9] lg:aspect-[21/9]", sizes: "100vw" },
];

export function CoCurricular({ content }: CoCurricularProps) {
  return (
    <section
      id="co-curricular-activities"
      aria-labelledby="cocurricular-heading"
      className="relative bg-mist"
    >
      <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-8">
            <SectionLabel index="05" className="text-muted">
              Beyond the lesson
            </SectionLabel>
            <h2 id="cocurricular-heading" className="reveal relative mt-8">
              <span className="display block text-[clamp(2.4rem,6.8vw,5.8rem)] text-ink">
                Co-curricular
              </span>{" "}
              <span className="script block pl-[16%] text-[clamp(2.4rem,6.8vw,5.8rem)] text-clay">
                Activities
              </span>
            </h2>
          </div>
          <p className="reveal max-w-sm leading-relaxed text-muted lg:col-span-4 lg:pb-6">{content.intro}</p>
        </div>

        {/* Collage */}
        <h3 className="eyebrow mt-16 text-[0.7rem] text-ink md:mt-20">Workshops &amp; events</h3>
        <ul className="mt-8 grid grid-cols-2 items-start gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-6">
          {content.gallery.map((photo, i) => {
            const slot = slots[i % slots.length];
            return (
              <li key={photo.src} className={slot.cell}>
                <figure className="group">
                  <div className={`reveal-image relative overflow-hidden ${slot.ratio}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={slot.sizes}
                      className="object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3 text-[0.72rem] uppercase tracking-[0.14em] text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        {/* Achievements + hobbies */}
        <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <h3 className="eyebrow text-[0.7rem] text-ink">Achievements</h3>
            <ol className="mt-6 space-y-8">
              {content.achievements.map((item, i) => (
                <li key={item} className="reveal grid grid-cols-[3rem_1fr] gap-4 sm:grid-cols-[4.5rem_1fr]">
                  <span className="text-4xl font-light leading-none tracking-tight text-clay sm:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                  <p className="border-t border-ink/15 pt-4 text-[1.05rem] font-medium leading-relaxed tracking-tight text-ink sm:text-[1.2rem]">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="reveal rounded-[1.75rem] bg-linen px-7 py-9 sm:px-9">
              <h3 className="eyebrow text-[0.7rem] text-ink">Hobbies &amp; interests</h3>
              <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[1.05rem] font-light italic leading-snug text-cocoa">
                {content.hobbies.map((hobby, i) => (
                  <li key={hobby} className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden="true" className="size-1 rotate-45 bg-taupe" />}
                    {hobby}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
