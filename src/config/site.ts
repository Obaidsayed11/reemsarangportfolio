import { portfolio } from "@/content/portfolio";

/**
 * Central SEO / site configuration.
 * Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://reemsarang.com).
 * Everything else — canonical URL, sitemap, robots, Open Graph — derives from here.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const siteConfig = {
  url: rawUrl.replace(/\/$/, ""),
  name: `${portfolio.person.name} — Portfolio`,
  shortName: portfolio.person.shortName,
  title: `${portfolio.person.name} · Pre-primary Educator Portfolio`,
  description:
    "Teaching portfolio of Reem Furquan Sarang, a pre-primary educator pursuing the Early Childhood Education Programme (ECEP) at Bombay Teachers’ Training College, with seven years of private tutoring experience from Nursery to Senior KG.",
  keywords: [
    "Reem Furquan Sarang",
    "pre-primary teacher",
    "early childhood educator",
    "ECEP",
    "Bombay Teachers’ Training College",
    "kindergarten teacher portfolio",
    "teaching aids",
    "play-based learning",
  ],
  locale: "en_IN",
  /** Used in sitemap <lastmod>. Update when content changes. */
  lastModified: "2026-12-14",
  copyrightYear: 2026,
  themeColor: "#F4EEEA",
  /** Optional social handle, e.g. "@reemsarang". Leave null if none. */
  twitterHandle: null as string | null,
} as const;

export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
