/**
 * Content model for the portfolio.
 *
 * Convention: any field typed `Maybe<T>` may be `null` while the real
 * information is still being collected. Components render a clearly
 * labelled <Placeholder /> for null values, so nothing is ever invented.
 */
export type Maybe<T> = T | null;

export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface NavItem {
  /** Section id used for the in-page anchor, e.g. "education-qualification". */
  id: string;
  /** Menu label, kept identical to the original Google Sites portfolio. */
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Person {
  name: string;
  firstName: string;
  shortName: string;
  role: string;
  specialisms: string[];
  greeting: string;
  intro: string;
  portrait: PortfolioImage;
  /** Background-removed portrait (transparent WebP) used in the hero. */
  cutout: PortfolioImage;
  stats: Stat[];
}

export interface About {
  lead: string;
  body: string[];
  images: [PortfolioImage, PortfolioImage];
  quote: string;
}

export type QualificationStatus = "completed" | "in-progress";

export interface Qualification {
  title: string;
  abbreviation?: string;
  institution: Maybe<string>;
  year: string;
  status: QualificationStatus;
  note?: string;
  logo?: PortfolioImage;
}

export interface Education {
  intro: string;
  qualifications: Qualification[];
  aside: { title: string; body: string };
}

export interface ExperienceEntry {
  role: string;
  organisation: string;
  period: string;
  points: string[];
}

export interface InternshipPlacement {
  school: string;
  period: string;
  points: string[];
}

export interface Internship {
  intro: string;
  /** Practice-teaching placements. Empty array renders a placeholder. */
  placements: InternshipPlacement[];
  experience: ExperienceEntry[];
  teachingAids: PortfolioImage[];
  lessonPlans: { intro: string; images: PortfolioImage[] };
}

export interface Skills {
  intro: string;
  image: PortfolioImage;
  core: string[];
  strengths: string[];
}

export interface CoCurricular {
  intro: string;
  gallery: PortfolioImage[];
  achievements: string[];
  hobbies: string[];
}

export interface Contact {
  heading: string;
  intro: string;
  email: string;
  phone: string;
  /** Phone number in E.164 format for the tel: link. */
  phoneHref: string;
  location: Maybe<string>;
  /** Path to a downloadable CV in /public, e.g. "/cv/reem-sarang-cv.pdf". */
  cvUrl: Maybe<string>;
  image: PortfolioImage;
}

export interface Portfolio {
  person: Person;
  about: About;
  education: Education;
  internship: Internship;
  skills: Skills;
  coCurricular: CoCurricular;
  contact: Contact;
}
