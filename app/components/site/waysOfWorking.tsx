import ArrowLink from "~/components/site/arrowLink";
import { CardLink, Label, liftCard } from "~/components/site/cards";
import Section from "~/components/site/section";
import { calUrl } from "~/components/site/siteNav";
import { localize, useLang } from "~/i18n";

// how we work together: the system check as the way in, then project, on
// demand and ongoing support; the same on the start page and on /cloud

const text = {
  de: {
    eyebrow: "Zusammenarbeit",
    heading: "So arbeiten wir zusammen.",
    start: "Einstieg",
    check: "System-Check",
    checkText:
      "Ich schaue mir Ihr System an und Sie bekommen einen kurzen Bericht: wo Risiken liegen, was Geld kostet, was als Nächstes sinnvoll ist. Zum Weitergeben an Ihre Geschäftsführung.",
    checkScope:
      "Im Grundpreis enthalten: eine Integration oder ein AWS-Konto, ein schriftlicher Bericht und ein Gespräch von 60 Minuten zum Ergebnis. Größere Systeme bekommen vorher einen festen Preis. Wird daraus ein Projekt, rechne ich den Betrag an.",
    price: "ab 1.600 €",
    priceNote: "zzgl. MwSt., je nach Größe des Systems",
    details: "Mehr Details",
    others: [
      {
        title: "Projekt",
        text: "Für klar umrissene Vorhaben wie eine Integration oder eine Migration. Nach dem Erstgespräch steht der Preis fest.",
        price: "Festpreis",
        // no page of its own: every project starts with the intro call
        href: calUrl,
        link: "Projekt besprechen",
      },
      {
        title: "Auf Abruf",
        text: "Für Fragen und kleinere Aufgaben. Sie melden sich, wenn Sie mich brauchen, abgerechnet wird nach Stunden.",
        price: "Stundenbasis",
        href: "/kontakt",
        link: "Kontakt aufnehmen",
      },
      {
        title: "Betreuen",
        text: "Ich behalte Ihr System im Blick, kümmere mich bei Störungen und auf Wunsch auch nachts und am Wochenende.",
        price: "Pauschale pro Monat",
        href: "/leistungen/betrieb",
        link: "Mehr zu Betrieb & Rufbereitschaft",
      },
    ],
    all: "Alle Leistungen ansehen",
  },
  en: {
    eyebrow: "Working together",
    heading: "How we work together.",
    start: "Getting started",
    check: "System check",
    checkText:
      "I look at your system and you get a short report: where the risks are, what costs money, what makes sense next. Ready to pass on to your management.",
    checkScope:
      "Included in the base price: one integration or one AWS account, a written report and a 60-minute call about the results. Larger systems get a fixed price up front. If it turns into a project, I credit the amount.",
    price: "from €1,600",
    priceNote: "plus VAT, depending on the size of the system",
    details: "More details",
    others: [
      {
        title: "Project",
        text: "For clearly defined work such as an integration or a migration. The price is fixed after the intro call.",
        price: "Fixed price",
        href: calUrl,
        link: "Talk about your project",
      },
      {
        title: "On demand",
        text: "For questions and smaller tasks. You get in touch when you need me, billed by the hour.",
        price: "Hourly",
        href: "/kontakt",
        link: "Get in touch",
      },
      {
        title: "Ongoing support",
        text: "I keep an eye on your system, step in when something breaks, and on request at night and on weekends too.",
        price: "Monthly flat fee",
        href: "/leistungen/betrieb",
        link: "More on operations & on-call",
      },
    ],
    all: "See all services",
  },
};

export default function WaysOfWorking({
  className = "",
  showAll = false,
}: {
  className?: string;
  // the link to the overview of all services, only where it isn't that page
  showAll?: boolean;
}) {
  const lang = useLang();
  const t = text[lang];

  return (
    <Section eyebrow={t.eyebrow} heading={t.heading} className={className}>
      <div className={`${liftCard} border-accent/40 bg-surface sm:p-9`}>
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:gap-12">
          <div>
            <Label>{t.start}</Label>
            <h3 className="mt-3 text-2xl font-bold text-heading transition-colors group-hover:text-accent-text-hover">
              {t.check}
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed">{t.checkText}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
              {t.checkScope}
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-3xl font-bold text-heading">{t.price}</p>
            <p className="mt-1 text-sm text-ink-muted">{t.priceNote}</p>
            <CardLink
              href={localize("/leistungen/system-check", lang)}
              title={t.check}
            >
              {t.details}
            </CardLink>
          </div>
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {t.others.map((item) => (
          <div key={item.title} className={`${liftCard} bg-surface`}>
            <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-accent-text-hover">
              {item.title}
            </h3>
            <p className="mt-1 font-semibold text-accent-text">{item.price}</p>
            <p className="mt-3 flex-1 leading-relaxed">{item.text}</p>
            <CardLink href={localize(item.href, lang)} title={item.title}>
              {item.link}
            </CardLink>
          </div>
        ))}
      </div>
      {showAll && (
        <ArrowLink href={localize("/leistungen", lang)}>{t.all}</ArrowLink>
      )}
    </Section>
  );
}
