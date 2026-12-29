import type { LoaderFunctionArgs } from "react-router";
import { useLocation } from "react-router";
import { englishPaths } from "./englishPaths";

// German lives at /, English under /en – the same addresses, except the pages
// listed in englishPaths, which have English ones
export type Lang = "de" | "en";

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "de";
}

export function useLang(): Lang {
  return langFromPath(useLocation().pathname);
}

export function langFromParams(params: { lang?: string }): Lang {
  return params.lang === "en" ? "en" : "de";
}

// "/leistungen" -> "/en/services", "/ueber-mich" -> "/en/about" for English,
// unchanged for German; a #anchor or ?query stays as it is
export function localize(path: string, lang: Lang) {
  if (lang === "de" || !path.startsWith("/")) return path;
  const [, page, rest] = path.match(/^([^?#]*)(.*)$/)!;
  if (page === "/") return "/en" + rest;
  return `/en${englishPaths[page] ?? page}${rest}`;
}

// the same page in the other language
export function switchLang(pathname: string) {
  if (langFromPath(pathname) === "en") {
    const page = pathname.replace(/^\/en/, "") || "/";
    const german = Object.entries(englishPaths).find(([, en]) => en === page);
    return german ? german[0] : page;
  }
  return localize(pathname, "en");
}

// the optional ($lang) segment only accepts "en" – anything else is a 404
export function langLoader({ params }: LoaderFunctionArgs) {
  if (params.lang !== undefined && params.lang !== "en") {
    throw new Response("Not found", { status: 404 });
  }
  return null;
}

// pick the text for the current language
export function t<T>(lang: Lang, texts: { de: T; en: T }): T {
  return texts[lang];
}
