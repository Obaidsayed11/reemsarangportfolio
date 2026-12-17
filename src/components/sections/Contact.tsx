import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, Download } from "lucide-react";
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
        {/* Cut-out portrait rising out of a ringed circle (echoes the hero's arch) */}
        <div className="relative lg:col-span-5">
          <div className="reveal relative mx-auto aspect-square w-[78%] max-w-[26rem] lg:w-full lg:max-w-[30rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-paper/10 ring-1 ring-paper/20 ring-offset-[14px] ring-offset-cocoa"
            />
            {/* Taller than the circle, rounded only at the bottom, so the head breaks out of the top */}
            <div className="absolute inset-x-0 bottom-0 top-[-30%] overflow-hidden rounded-b-full">
              <Image
                src={contact.image.src}
                alt={contact.image.alt}
                fill
                sizes="(min-width: 1024px) 30rem, 78vw"
                className="object-contain object-bottom drop-shadow-[0_20px_30px_rgb(0_0_0/0.25)]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel index="06" className="text-paper/70">
            Contact
          </SectionLabel>

          <h2 id="contact-heading" className="reveal mt-8">
            <span className="script block text-3xl text-linen sm:text-4xl">Say hello —</span>{" "}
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
                    <span className="mt-1 block truncate text-lg font-medium tracking-tight sm:text-xl">{value}</span>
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
                <span className="mt-1 block text-lg font-medium tracking-tight sm:text-xl">
                  {contact.location ?? <Placeholder className="mt-1">Mumbai</Placeholder>}
                </span>
              </span>
            </li>
          </ul>

          <div className="mt-10">
            {contact.cvUrl ? (
              <a
                href={contact.cvUrl}
                download="Reem-Furquan-Sarang-CV.pdf"
                className="group inline-flex items-center gap-3 rounded-full bg-paper py-3.5 pl-7 pr-3.5 text-sm font-medium text-cocoa transition-colors hover:bg-linen"
              >
                Download my CV
                <span className="flex size-7 items-center justify-center rounded-full bg-cocoa/10 transition-transform duration-500 ease-(--ease-soft) group-hover:translate-y-0.5">
                  <Download aria-hidden="true" className="size-3.5" strokeWidth={2} />
                </span>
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
