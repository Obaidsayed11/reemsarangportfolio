import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { Contact as ContactContent } from "@/types/portfolio";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface ContactProps {
  contact: ContactContent;
}

export function Contact({ contact }: ContactProps) {
  const rows = [
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phoneHref}` },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-cocoa text-paper"
    >
      <div className="mx-auto grid max-w-[90rem] gap-16 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-x-10 lg:px-12">
        {/* Circular portrait, bleeding off the left edge on desktop */}
        <div className="relative lg:col-span-5">
          <div className="reveal-image relative mx-auto aspect-square w-[78%] max-w-[26rem] overflow-hidden rounded-full ring-1 ring-paper/20 ring-offset-[14px] ring-offset-cocoa lg:-ml-[22%] lg:w-[120%] lg:max-w-[34rem]">
            <Image
              src={contact.image.src}
              alt={contact.image.alt}
              fill
              sizes="(min-width: 1024px) 34rem, 78vw"
              className="object-cover object-[50%_28%]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel index="06" className="text-paper/70">
            Contact
          </SectionLabel>

          <h2 id="contact-heading" className="reveal mt-8">
            <span className="script block text-5xl text-linen sm:text-6xl">Say hello —</span>{" "}
            <span className="mt-2 block font-sans text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold uppercase leading-[0.95] tracking-tight">
              {contact.heading}
            </span>
          </h2>

          <p className="reveal mt-8 max-w-md leading-relaxed text-paper/80">{contact.intro}</p>

          <ul className="mt-12 border-t border-paper/20">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="border-b border-paper/20">
                <a
                  href={href}
                  className="group flex items-center gap-5 py-5 transition-colors hover:text-linen"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-paper/30 transition-colors group-hover:border-paper group-hover:bg-paper group-hover:text-cocoa">
                    <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-[0.6rem] text-paper/60">{label}</span>
                    <span className="mt-1 block truncate font-serif text-xl sm:text-2xl">{value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-5 shrink-0 opacity-50 transition-transform duration-500 ease-(--ease-soft) group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    strokeWidth={1.25}
                  />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-5 border-b border-paper/20 py-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-paper/30">
                <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </span>
              <span>
                <span className="eyebrow block text-[0.6rem] text-paper/60">Location</span>
                <span className="mt-1 block font-serif text-xl sm:text-2xl">
                  {contact.location ?? <Placeholder className="mt-1">Location to be added</Placeholder>}
                </span>
              </span>
            </li>
          </ul>

          <div className="mt-10">
            {contact.cvUrl ? (
              <a
                href={contact.cvUrl}
                className="inline-flex items-center gap-3 rounded-full bg-paper px-7 py-3.5 text-sm tracking-wide text-cocoa transition-colors hover:bg-linen"
              >
                View my CV <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </a>
            ) : (
              <Placeholder>CV download to be added</Placeholder>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
