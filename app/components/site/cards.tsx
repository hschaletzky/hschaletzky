import type { ReactNode } from "react";

// a card that is one big link: it lifts a little on hover, like the offer
// cards; the link's ::after covers the card, so screen readers still announce
// just the one link
export const liftCard =
  "group relative flex flex-col rounded-3xl border border-line/10 p-7 transition hover:-translate-y-0.5 hover:border-accent/50 has-[a:focus-visible]:border-accent sm:p-8";

export function CardLink({
  href,
  title,
  external = false,
  children,
}: {
  href: string;
  title: string;
  // another site: opens in a new tab, with ↗ instead of →
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className="mt-6 inline-block font-semibold text-accent-text after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus:outline-hidden group-hover:text-accent-text-hover"
    >
      {children}
      <span className="sr-only">: {title}</span>{" "}
      <span
        aria-hidden="true"
        className="inline-block transition-transform group-hover:translate-x-1"
      >
        {external ? "↗" : "→"}
      </span>
    </a>
  );
}

// the small uppercase label above a block, e.g. "Vorher"
export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-text">
      {children}
    </p>
  );
}
