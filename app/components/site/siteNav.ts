import { localize, type Lang } from "~/i18n";

// main links shown in the desktop header
export function getSiteNav(lang: Lang) {
  if (lang === "de") {
    return [
      { label: "Leistungen", href: "/leistungen" },
      { label: "Über mich", href: "/ueber-mich" },
    ];
  }
  return [
    { label: "Services", href: "/en/services" },
    { label: "About", href: "/en/about" },
  ];
}

// external links (blog, GitHub, LinkedIn) open in a new tab
export type SiteLink = { label: string; href: string; external?: boolean };

// every page, grouped – used by the mobile menu and the footer
export function getSiteMap(lang: Lang): { title: string; links: SiteLink[] }[] {
  const de = lang === "de";
  return [
    {
      title: de ? "Leistungen" : "Services",
      links: [
        {
          label: de ? "Alle Leistungen" : "All services",
          href: localize("/leistungen", lang),
        },
        {
          label: de ? "System-Check" : "System check",
          href: localize("/leistungen/system-check", lang),
        },
        {
          label: de ? "Systemintegration" : "System integration",
          href: localize("/leistungen/systemintegration", lang),
        },
        {
          label: de ? "Migration nach AWS" : "Migration to AWS",
          href: localize("/leistungen/aws-migration", lang),
        },
        {
          label: de ? "Betrieb & Rufbereitschaft" : "Operations & on-call",
          href: localize("/leistungen/betrieb", lang),
        },
      ],
    },
    {
      title: de ? "Über mich" : "About",
      links: [
        {
          label: de ? "Übersicht" : "Overview",
          href: localize("/ueber-mich", lang),
        },
        { label: "Stack", href: localize("/stack", lang) },
        {
          label: de ? "Hobbyprojekte" : "Side projects",
          href: localize("/hobbyprojekte", lang),
        },
        {
          label: "Blog",
          href: "https://blog.hschaletzky.com",
          external: true,
        },
        {
          label: "GitHub",
          href: "https://github.com/hannesschaletzky",
          external: true,
        },
        {
          label: "LinkedIn",
          href: "https://linkedin.com/in/hannesschaletzky/",
          external: true,
        },
      ],
    },
    {
      title: de ? "Kontakt" : "Contact",
      links: [
        {
          label: de ? "Alle Kontaktwege" : "All ways to reach me",
          href: localize("/kontakt", lang),
        },
        {
          label: de ? "Erstgespräch buchen" : "Book an intro call",
          href: calUrl,
          external: true,
        },
        { label: mail, href: `mailto:${mail}` },
        phone,
      ],
    },
  ];
}

// intro calls – plain link, nothing from cal.com loads on this site
export const calUrl = "https://cal.com/hannesschaletzky";

// business number, the same as in the imprint
export const phone = {
  label: "+49 162 8525830",
  number: "+491628525830",
  href: "tel:+491628525830",
};

// the one mail address, also in the imprint and the structured data
export const mail = "info@hschaletzky.com";

// the legal pages exist in German only
export const legalPaths = ["/impressum", "/datenschutz"];

// German-only pages: the language switch leads to the English start page
export function isGermanOnly(pathname: string) {
  return legalPaths.includes(pathname);
}

export function getLegalLinks(lang: Lang) {
  return [
    { label: lang === "de" ? "Impressum" : "Imprint", href: "/impressum" },
    {
      label: lang === "de" ? "Datenschutz" : "Privacy policy",
      href: "/datenschutz",
    },
  ];
}
