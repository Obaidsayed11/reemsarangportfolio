import Image from "next/image";
import type { About as AboutContent } from "@/types/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface AboutProps {
  about: AboutContent;
}

export function About({ about }: AboutProps) {
  const [tall, frame] = about.images;

  return (
    <section aria-labelledby="about-heading" className="relative bg-mist">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:gap-x-10 lg:px-12">
        {/* Heading — bold sans + script, a direct nod to the reference's "ABOUT ME" slide */}
        <div className="lg:col-span-5">
          <SectionLabel index="01" className="text-muted">
            Introduction
          </SectionLabel>
          <h2 id="about-heading" className="reveal mt-8 flex items-baseline gap-[0.22em] text-[clamp(3rem,7vw,5.6rem)]">
            <span className="display text-ink">About</span>{" "}
            <span className="script text-clay">me</span>
          </h2>

          <div className="relative mt-14 hidden lg:block">
            <figure className="reveal-image relative ml-auto aspect-[9/16] w-[62%] overflow-hidden rounded-[1.75rem]">
              <Image
                src={tall.src}
                alt={tall.alt}
                fill
                sizes="22vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <p className="reveal text-[clamp(1.4rem,2.7vw,2.15rem)] font-light leading-[1.4] tracking-[-0.02em] text-ink">
            <span className="font-semibold text-clay">“</span>
            {about.lead}
            <span className="font-semibold text-clay">”</span>
          </p>

          <div className="mt-10 space-y-5 text-[1.02rem] leading-[1.8] text-muted md:columns-2 md:gap-10 md:space-y-0 [&>p+p]:md:mt-0">
            {about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="reveal mb-5 break-inside-avoid">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Quote panel */}
          <div className="mt-14 grid grid-cols-[minmax(0,7rem)_1fr] items-center gap-6 border-t border-ink/15 pt-10 sm:grid-cols-[9rem_1fr] sm:gap-10">
            <figure className="reveal-image relative aspect-[9/16] overflow-hidden rounded-t-full">
              <Image src={frame.src} alt={frame.alt} fill sizes="9rem" className="object-cover" />
            </figure>
            <blockquote className="reveal">
              <p className="text-lg font-light italic leading-snug text-cocoa sm:text-xl">
                {about.quote}
              </p>
            </blockquote>
          </div>

          {/* Mobile-only image */}
          <figure className="reveal-image relative mt-14 aspect-[4/5] overflow-hidden rounded-[1.75rem] lg:hidden">
            <Image
              src={tall.src}
              alt={tall.alt}
              fill
              sizes="(min-width: 640px) 80vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
