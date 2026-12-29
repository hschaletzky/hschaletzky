import type { ReactNode } from "react";
import { Label } from "~/components/site/cards";
import { testimonials } from "~/components/site/testimonials";
import { useLang } from "~/i18n";

// a number or short fact inside running text
export const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-heading">{children}</strong>
);

// one project in depth, like the first page of the CV: before – what I did –
// after, with numbers, then the client's voice once. The after part is either
// running text or the result in a few categories (e.g. revenue, risk, cost).
export default function ReferenceProject({
  eyebrow,
  heading,
  sub,
  diagram,
  labels,
  before,
  bullets,
  after,
  results,
  quoteName,
  className = "bg-band",
  children,
}: {
  eyebrow: string;
  heading: string;
  sub: string;
  diagram?: ReactNode;
  labels: { before: string; did: string; after: string };
  before: string;
  bullets: string[];
  after?: ReactNode;
  // the number large on top, what it counts, one short sentence
  results?: {
    label: string;
    value: string;
    valueLabel: string;
    text: string;
  }[];
  quoteName: string;
  className?: string;
  children?: ReactNode;
}) {
  const lang = useLang();
  const quote = testimonials.find((x) => x.name === quoteName)!;
  const open = lang === "de" ? "„" : "“";
  const close = lang === "de" ? "“" : "”";

  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Label>{eyebrow}</Label>
        <h2 className="mt-3 text-balance text-3xl font-bold leading-tight text-heading sm:text-4xl sm:leading-10">
          {heading}
        </h2>
        <p className="mt-3 text-lg text-ink-muted">{sub}</p>

        {diagram}

        <div
          className={`mt-12 grid gap-10 ${results ? "md:grid-cols-2" : "md:grid-cols-3"}`}
        >
          <div>
            <Label>{labels.before}</Label>
            <p className="mt-3 leading-relaxed">{before}</p>
          </div>
          <div>
            <Label>{labels.did}</Label>
            <ul className="mt-3 space-y-2.5">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
          {after && (
            <div>
              <Label>{labels.after}</Label>
              <p className="mt-3 leading-relaxed text-ink-bright">{after}</p>
            </div>
          )}
        </div>

        {/* the result in categories, each with its numbers */}
        {results && (
          <div className="mt-12">
            <Label>{labels.after}</Label>
            <ul className="mt-5 grid gap-6 md:grid-cols-3">
              {results.map((result) => (
                <li
                  key={result.label}
                  className="flex flex-col rounded-2xl border border-line/10 bg-surface p-6"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
                    {result.label}
                  </p>
                  <p className="mt-4 text-4xl font-semibold text-heading">
                    {result.value}
                  </p>
                  <p className="mt-1 font-semibold text-accent-text">
                    {result.valueLabel}
                  </p>
                  <p className="mt-4 leading-relaxed">{result.text}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <figure className="mt-14 rounded-[20px] border border-line/10 bg-surface px-6 py-7 sm:px-8">
          <blockquote className="border-l-[3px] border-accent pl-6 text-lg leading-relaxed text-ink-bright sm:text-xl sm:leading-relaxed">
            {open}
            {quote.quote[lang]}
            {close}
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-4 pl-7">
            {quote.logo && (
              <img
                src={quote.logo.src}
                width={quote.logo.width}
                height={quote.logo.height}
                loading="lazy"
                alt=""
                className="h-10 w-auto rounded-lg"
              />
            )}
            <a
              href={quote.href}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <span className="font-semibold text-heading transition-colors group-hover:text-accent-text-hover">
                {quote.name}{" "}
                <span aria-hidden="true" className="text-accent-text">
                  ↗
                </span>
              </span>
              <span className="block text-sm text-ink-muted">
                {quote.role[lang]}
              </span>
            </a>
          </figcaption>
        </figure>

        {children}
      </div>
    </section>
  );
}
