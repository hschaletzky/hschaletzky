import type { ReactNode } from "react";
import ContactBox from "~/components/site/contactBox";
import FaqSection from "~/components/site/faqSection";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import MountainHero from "~/components/site/mountainHero";
import Section from "~/components/site/section";
import { useLang } from "~/i18n";

type Faq = { question: string; answer: string };

// the frame of every service page, the same order as the start page: the
// pain as a question in the hero, the page's own sections (situations, what I
// do, one project with numbers, price on the band), then FAQ on the page
// colour and the contact box
export default function ServicePage({
  hero,
  faq,
  faqOnBand = false,
  children,
}: {
  hero: {
    heading: string;
    intro: string;
    cta: { label: string; href: string };
  };
  faq: { heading: string; faqs: Faq[] };
  // so the colours keep alternating: the FAQ on the band when the section
  // above it is on the page colour
  faqOnBand?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <MountainHero
          heading={hero.heading}
          intro={hero.intro}
          cta={hero.cta}
        />

        {children}

        <FaqSection
          heading={faq.heading}
          faqs={faq.faqs}
          className={faqOnBand ? "bg-band" : ""}
        />

        <ContactBox above={faqOnBand ? "--color-band" : undefined} />
      </main>

      <Footer />
    </div>
  );
}

// "Kommt Ihnen das bekannt vor?": concrete moments from the client's day, as
// they would say them
export function Situations({
  eyebrow,
  heading,
  items,
}: {
  eyebrow: string;
  heading: string;
  items: string[];
}) {
  const lang = useLang();
  const open = lang === "de" ? "„" : "“";
  const close = lang === "de" ? "“" : "”";

  return (
    <Section eyebrow={eyebrow} heading={heading}>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="border-t border-line/10 py-7 text-xl leading-snug text-heading"
          >
            {open}
            {item}
            {close}
          </li>
        ))}
      </ul>
    </Section>
  );
}

// what I connect: one card per kind of system, the products as small tags
// and one sentence on what the integration does there; label, tags and text
// start at the same height in every card of a row
export function SystemCards({
  eyebrow,
  heading,
  intro,
  items,
  className = "bg-band",
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  items: { title: string; products: string[]; text: string }[];
  className?: string;
}) {
  return (
    <Section
      eyebrow={eyebrow}
      heading={heading}
      intro={intro}
      className={className}
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li
            key={item.title}
            className="row-span-3 grid grid-rows-subgrid gap-0 rounded-2xl border border-line/10 bg-surface p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-text">
              {item.title}
            </p>
            <ul className="mt-4 flex flex-wrap content-start items-start gap-2">
              {item.products.map((product) => (
                <li
                  key={product}
                  className="rounded-full border border-line/20 px-3 py-1 text-sm font-semibold text-heading"
                >
                  {product}
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
