import { getSiteMap } from "~/components/site/siteNav";

// indexable pages of the site (German addresses, English under /en) – used for
// sitemap.xml (legal pages are noindex)
export const siteUrl = "https://hschaletzky.com";

// every page of the navigation (start page first), without external links and
// mail or phone links, plus the case studies
export const sitePages = [
  "/",
  ...getSiteMap("de")
    .flatMap((group) => group.links)
    .filter((link) => !link.external && link.href.startsWith("/"))
    .map((link) => link.href),
  // case studies, linked from the pages but not in the navigation
  "/leistungen/praxis/geraetebestand",
];
