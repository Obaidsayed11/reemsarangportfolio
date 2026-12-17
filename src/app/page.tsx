import { navigation, portfolio } from "@/content/portfolio";
import { absoluteUrl, siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Ticker } from "@/components/sections/Ticker";
import { Education } from "@/components/sections/Education";
import { Internship } from "@/components/sections/Internship";
import { Skills } from "@/components/sections/Skills";
import { CoCurricular } from "@/components/sections/CoCurricular";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/ui/JsonLd";

/** Structured data — only facts present in the content file. */
function buildStructuredData() {
  const { person, education, skills, contact } = portfolio;
  const ecep = education.qualifications.find((q) => q.abbreviation === "ECEP");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/#profile"),
        url: absoluteUrl("/"),
        name: siteConfig.title,
        isPartOf: { "@id": absoluteUrl("/#website") },
        mainEntity: { "@id": absoluteUrl("/#person") },
      },
      {
        "@type": "Person",
        "@id": absoluteUrl("/#person"),
        name: person.name,
        jobTitle: person.role,
        description: siteConfig.description,
        image: absoluteUrl(person.portrait.src),
        url: absoluteUrl("/"),
        email: `mailto:${contact.email}`,
        telephone: contact.phoneHref,
        knowsAbout: [...person.specialisms, ...skills.core],
        ...(ecep?.institution
          ? {
              affiliation: {
                "@type": "EducationalOrganization",
                name: ecep.institution,
              },
            }
          : {}),
      },
    ],
  };
}

export default function Home() {
  const { person, about, education, internship, skills, coCurricular, contact } = portfolio;

  return (
    <>
      <JsonLd data={buildStructuredData()} />
      <SiteHeader items={navigation} brand={person.shortName} email={contact.email} />

      <main id="main" className="grain">
        <section id="home" aria-label="Introduction">
          <Hero person={person} />
          <Ticker items={skills.core} />
          <About about={about} />
        </section>
        <Education education={education} />
        <Internship internship={internship} />
        <Skills skills={skills} />
        <CoCurricular content={coCurricular} />
        <Contact contact={contact} />
      </main>

      <SiteFooter name={person.name} year={siteConfig.copyrightYear} items={navigation} />
    </>
  );
}
