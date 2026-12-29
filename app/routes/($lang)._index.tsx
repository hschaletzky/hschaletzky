import type { MetaFunction } from "react-router";
import type { ReactNode } from "react";
import ArrowLink from "~/components/site/arrowLink";
import { DiagramSvg, diagrams } from "~/components/site/architecture";
import { primaryButton } from "~/components/site/buttons";
import ContactBox from "~/components/site/contactBox";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import { businessJsonLd, pageMeta } from "~/components/site/pageMeta";
import Section from "~/components/site/section";
import { calUrl, phone } from "~/components/site/siteNav";
import { testimonials } from "~/components/site/testimonials";
import { langFromParams, langLoader, localize, useLang } from "~/i18n";

// index: the pain in the hero, facts below the mountains, the situations
// clients recognise, one reference project in depth (before – what I did –
// after, with numbers), two more as teasers, how we work together, contact

export const loader = langLoader;

// a number or short fact inside running text
const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-heading">{children}</strong>
);

const text = {
  de: {
    title: "Hannes Schaletzky | Cloud & Integrationen",
    heading: "Pflegen Sie dieselben Daten in mehreren Systemen?",
    intro:
      "Ich verbinde unter anderem Ticketsystem, Geräteverwaltung und Microsoft 365, damit Sie Daten nur noch an einer Stelle pflegen. Bei blu betreue ich so heute 12\u00a0Integrationen für 7\u00a0Kunden.",
    description:
      "Software Engineer aus Berlin, im DACH-Raum remote oder vor Ort: Integrationen für Xurrent, Microsoft 365 und Geräteverwaltung, Cloud auf AWS, gebaut und betrieben.",
    cta: "Kostenloses Erstgespräch buchen",
    facts: [
      {
        value: "Seit 2024",
        label: "freiberuflich, vorher KPMG und DigitalService",
      },
      {
        value: "8 Systeme",
        label: "an Xurrent angebunden, Cloud und On\u2011Prem",
      },
      {
        value: "17 Schritte",
        label: "im On- und Offboarding automatisiert",
      },
      { value: "Vertraulich", label: "auf Wunsch mit NDA" },
    ],
    situations: {
      eyebrow: "Typische Lagen",
      heading: "Kommt Ihnen das bekannt vor?",
      intro: "Sätze, die ich in IT-Teams oft höre.",
      items: [
        {
          label: "Systemintegration",
          quote: "Neue Geräte tragen wir von Hand ins Ticketsystem ein.",
          href: "/cloud/systemintegration",
        },
        {
          label: "On- und Offboarding",
          quote:
            "Beim Austritt vergisst jedes Mal jemand, ein Konto zu sperren.",
          href: "/cloud/systemintegration",
        },
        {
          label: "Fristen",
          quote: "Schon wieder ist eine Kündigungsfrist durchgerutscht.",
          href: "/cloud/systemintegration",
        },
        {
          label: "Migration nach AWS",
          quote:
            "Unsere App läuft auf Vercel. Für sensible Daten wollen wir eine eigene Umgebung.",
          href: "/cloud/aws-migration",
        },
        {
          label: "Übernahme",
          quote:
            "Die Integration hat ein Ex-Kollege gebaut. Keiner traut sich ran.",
          href: "/cloud/betrieb",
        },
        {
          label: "System-Check",
          quote: "Wir wissen nicht, ob unser System das Wachstum mitmacht.",
          href: "/cloud/system-check",
        },
      ],
      all: "Alle Leistungen ansehen",
    },
    reference: {
      eyebrow: "Referenzprojekt",
      heading: "Eine Plattform für alle Xurrent-Integrationen.",
      sub: "blu Systems GmbH · allein entwickelt, bis heute betreut",
      before: "Vorher",
      did: "Was ich gemacht habe",
      after: "Nachher",
      beforeText:
        "Ohne eigene Integrationen war blu auf teure externe Anbieter angewiesen und musste einzelne Projekte absagen.",
      bullets: [
        "Plattform, die jeden Kunden in einer eigenen, getrennten Umgebung ausführt",
        "8 Systeme an Xurrent angebunden, u. a. Entra ID, Intune, Active Directory und ACMP",
        "On- und Offboarding per Ticket, in der Cloud und im Kundennetz, aus 17 Schritten",
        "Fehler landen als Rückmeldung direkt im Ticket in Xurrent und lösen dort Abläufe aus",
      ],
      afterText: (
        <>
          Damit konnte blu Integrationen selbst liefern, auch solche, die es im
          Xurrent App Store nicht gab. <B>12</B> Integrationen laufen produktiv
          bei <B>7</B> Endkunden, abgesichert durch <B>1.595</B> automatisierte
          Tests.
        </>
      ),
      flow: {
        xurrent: ["Xurrent", "Ticket beim Kunden"],
        starts: "startet",
        platformFrame: "Plattform, Hetzner und AWS Frankfurt",
        integration: [
          "Integration",
          "ein Docker-Task je Lauf, Secrets je Mandant",
        ],
        cloudFrame: "Microsoft Cloud",
        cloud: ["Entra ID", "Exchange Online"],
        netFrame: "Kundennetz",
        net: ["Mid-Server", "AD, Datenbanken, nur ausgehendes HTTPS"],
        back: "Das Ergebnis geht zurück ins Ticket.",
      },
    },
    more: {
      eyebrow: "Weitere Projekte",
      items: [
        {
          client: "tilde ventures",
          title: "Vorsorge-Plattform in die eigene AWS-Umgebung",
          text: (
            <>
              Die Plattform läuft komplett in AWS, mit Staging vor Produktion.
              Auf dieser Testinfrastruktur hat das Team die Suite danach selbst
              von <B>536</B> auf über <B>2.000</B> Tests ausgebaut.
            </>
          ),
          link: "Zur Migration nach AWS",
          href: "/cloud/aws-migration",
        },
        {
          client: "blu Systems · Stadtverwaltung",
          title: "Ein Gerätebestand statt drei Listen",
          text: (
            <>
              Etwa <B>1.500</B> Rechner, <B>2.400</B> Monitore und <B>800</B>{" "}
              Mobilgeräte stehen jetzt an <B>einer</B> Stelle: in Xurrent. Der
              Abgleich läuft <B>dreimal täglich</B>.
            </>
          ),
          link: "Ganzes Praxisbeispiel lesen",
          href: "/cloud/praxis/geraetebestand",
        },
      ],
    },
    work: {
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
          title: "Betreuen",
          text: "Ich behalte Ihr System im Blick, kümmere mich bei Störungen und auf Wunsch auch nachts und am Wochenende.",
          price: "Pauschale pro Monat",
          href: "/cloud/betrieb",
          link: "Mehr zu Betrieb & Rufbereitschaft",
        },
      ],
      all: "Alle Leistungen ansehen",
    },
  },
  en: {
    title: "Hannes Schaletzky | Freelance Software Engineer",
    heading: "Maintaining the same data in several systems?",
    intro:
      "I connect your ticketing system, device management, Microsoft 365 and more, so you only keep data in one place. At blu, I run 12\u00a0integrations for 7\u00a0customers this way today.",
    description:
      "Software engineer from Berlin, remote or on-site in the DACH region: integrations for Xurrent, Microsoft 365 and device management, cloud on AWS, built and run.",
    cta: "Book a free intro call",
    facts: [
      {
        value: "Since 2024",
        label: "freelance, previously KPMG and DigitalService",
      },
      {
        value: "8 systems",
        label: "connected to Xurrent, cloud and on\u2011prem",
      },
      {
        value: "17 steps",
        label: "automated in on- and offboarding",
      },
      { value: "Confidential", label: "with an NDA on request" },
    ],
    situations: {
      eyebrow: "Typical situations",
      heading: "Does this sound familiar?",
      intro: "Things I often hear in IT teams.",
      items: [
        {
          label: "System integration",
          quote: "We enter new devices into the ticketing system by hand.",
          href: "/cloud/systemintegration",
        },
        {
          label: "On- and offboarding",
          quote:
            "When someone leaves, somebody always forgets to lock an account.",
          href: "/cloud/systemintegration",
        },
        {
          label: "Deadlines",
          quote: "Another notice period has slipped through.",
          href: "/cloud/systemintegration",
        },
        {
          label: "Migration to AWS",
          quote:
            "Our app runs on Vercel. For sensitive data we want our own environment.",
          href: "/cloud/aws-migration",
        },
        {
          label: "Takeover",
          quote:
            "A former colleague built the integration. Nobody dares to touch it.",
          href: "/cloud/betrieb",
        },
        {
          label: "System check",
          quote:
            "We don't know whether our system can keep up with our growth.",
          href: "/cloud/system-check",
        },
      ],
      all: "See all services",
    },
    reference: {
      eyebrow: "Reference project",
      heading: "One platform for all Xurrent integrations.",
      sub: "blu Systems GmbH · built single-handedly, still run by me",
      before: "Before",
      did: "What I did",
      after: "After",
      beforeText:
        "Without integrations of its own, blu depended on expensive external providers and had to turn down some projects.",
      bullets: [
        "A platform that runs every customer in its own, separate environment",
        "8 systems connected to Xurrent, including Entra ID, Intune, Active Directory and ACMP",
        "On- and offboarding by ticket, in the cloud and in the customer network, in 17 steps",
        "Errors go straight back to the Xurrent ticket as feedback and trigger workflows there",
      ],
      afterText: (
        <>
          This let blu deliver integrations itself, including ones the Xurrent
          App Store did not offer. <B>12</B> integrations run in production for{" "}
          <B>7</B> end customers, backed by <B>1,595</B> automated tests.
        </>
      ),
      flow: {
        xurrent: ["Xurrent", "ticket at the customer"],
        starts: "starts",
        platformFrame: "Platform, Hetzner and AWS Frankfurt",
        integration: [
          "Integration",
          "one Docker task per run, secrets per tenant",
        ],
        cloudFrame: "Microsoft cloud",
        cloud: ["Entra ID", "Exchange Online"],
        netFrame: "Customer network",
        net: ["Mid server", "AD, databases, outbound HTTPS only"],
        back: "The result goes back to the ticket.",
      },
    },
    more: {
      eyebrow: "More projects",
      items: [
        {
          client: "tilde ventures",
          title: "Health care directive platform in its own AWS environment",
          text: (
            <>
              The platform runs entirely on AWS, with staging ahead of
              production. On this test infrastructure the team then grew the
              suite from <B>536</B> to more than <B>2,000</B> tests on its own.
            </>
          ),
          link: "To the AWS migration",
          href: "/cloud/aws-migration",
        },
        {
          client: "blu Systems · city administration",
          title: "One device inventory instead of three lists",
          text: (
            <>
              About <B>1,500</B> computers, <B>2,400</B> monitors and <B>800</B>{" "}
              mobile devices are now in <B>one</B> place: Xurrent. They are
              matched <B>three times a day</B>.
            </>
          ),
          link: "Read the full case study",
          href: "/cloud/praxis/geraetebestand",
        },
      ],
    },
    work: {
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
          title: "Ongoing support",
          text: "I keep an eye on your system, step in when something breaks, and on request at night and on weekends too.",
          price: "Monthly flat fee",
          href: "/cloud/betrieb",
          link: "More on operations & on-call",
        },
      ],
      all: "See all services",
    },
  },
};

export const meta: MetaFunction = ({ params }) => {
  const lang = langFromParams(params);
  return [
    ...pageMeta({
      title: text[lang].title,
      description: text[lang].description,
      path: "/",
      lang,
    }),
    businessJsonLd(lang),
  ];
};

// a card that is one big link: it lifts a little on hover, like the offer
// cards; the link's ::after covers the card, so screen readers still announce
// just the one link
const liftCard =
  "group relative flex flex-col rounded-3xl border border-line/10 p-7 transition hover:-translate-y-0.5 hover:border-accent/50 has-[a:focus-visible]:border-accent sm:p-8";

function CardLink({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="mt-6 inline-block font-semibold text-accent-text after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus:outline-hidden group-hover:text-accent-text-hover"
    >
      {children}
      <span className="sr-only">: {title}</span>{" "}
      <span
        aria-hidden="true"
        className="inline-block transition-transform group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}

// the small uppercase label above a block, e.g. "Vorher"
function Label({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent-text">
      {children}
    </p>
  );
}

// a box of the phone version of the architecture
function FlowBox({
  lines,
  highlight,
}: {
  lines: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl bg-page px-3.5 py-3 text-center ${highlight ? "border-2 border-accent" : "border border-line/20"}`}
    >
      <p className="font-semibold text-heading">{lines[0]}</p>
      <p className="mt-0.5 text-[13px] leading-snug text-ink-muted">
        {lines[1]}
      </p>
    </div>
  );
}

function FlowFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line/20 p-2.5">
      <p className="mb-2 text-xs text-ink-muted">{label}</p>
      {children}
    </div>
  );
}

function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1.5 text-[13px] text-ink-muted">
      <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true">
        <path
          d="M6 0 V15 M1 10 L6 16 L11 10"
          className="stroke-ink-muted"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
      {label}
    </div>
  );
}

export default function Index() {
  const lang = useLang();
  const t = text[lang];
  const ref = t.reference;
  const quote = testimonials.find((x) => x.name === "Tien Hào Vu")!;

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* hero: at least one screen high (minus the header), text, buttons
            and photo centred above the mountains, which close the screen; the
            facts only come after scrolling, on the same colour */}
        <section className="relative -mb-px flex min-h-[calc(100svh-77px)] flex-col justify-center overflow-hidden md:min-h-[calc(100svh-69px)]">
          <div className="relative mx-auto flex w-full max-w-6xl flex-col-reverse items-start gap-7 px-4 pb-40 pt-8 sm:px-6 md:flex-row md:items-center md:gap-16 md:pb-[220px] md:pt-12">
            <div className="min-w-0 flex-1">
              {/* one weight, at most two lines */}
              <h1 className="max-w-[17em] text-balance text-[36px] font-semibold leading-[1.15] tracking-[-0.01em] text-heading sm:text-5xl sm:leading-[1.15]">
                {t.heading}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                {t.intro}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={calUrl}
                  className={`${primaryButton} inline-flex min-h-13 w-full items-center justify-center sm:w-auto`}
                >
                  {t.cta}
                </a>
                <a
                  href={phone.href}
                  className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full border border-line/20 px-6 font-semibold text-ink transition hover:border-accent hover:text-accent-text-hover sm:w-auto"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                  {phone.label}
                </a>
              </div>
            </div>
            <img
              src="/hannes-portrait.jpg"
              width={960}
              height={960}
              alt="Hannes Schaletzky"
              className="h-[150px] w-[150px] shrink-0 rounded-full object-cover ring-1 ring-line/15 md:h-[260px] md:w-[260px]"
            />
          </div>

          {/* back range, the summit with the A of the logo, a low front range
              in the page colour that hides the summit's base */}
          <svg
            viewBox="0 190 1200 210"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-[90px] w-full md:h-[140px]"
          >
            <path
              d="M0 400 L180 260 L300 320 L460 220 L600 290 L760 200 L900 280 L1050 240 L1200 300 L1200 400Z"
              className="fill-mountain-back"
            />
          </svg>
          <svg
            viewBox="380 130 440 270"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-1/2 h-[110px] w-auto -translate-x-1/2 md:h-[170px]"
          >
            <path
              d="M380 400 L600 140 L820 400Z"
              className="fill-mountain-front/60"
            />
            <path
              d="M469.5 400 L600 160 L730.5 400 L704 400 L600 208.7 L496 400Z"
              className="fill-peak/40"
            />
          </svg>
          <svg
            viewBox="0 190 1200 210"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-px h-[50px] w-full md:h-[77px]"
          >
            <path
              d="M0 400 L240 320 L420 350 L600 300 L780 350 L960 310 L1200 370 L1200 400Z"
              className="fill-page"
            />
          </svg>
        </section>

        {/* the facts, no box: a centred row below the mountains, thin lines
            between them */}
        <section>
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-4 pt-14 text-center sm:px-6 md:grid-cols-4 md:pt-20">
            {t.facts.map((fact, i) => (
              <div
                key={fact.value}
                className={`border-line/10 px-4 md:px-6 ${i % 2 ? "border-l border-line/10" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="text-2xl font-semibold text-heading">
                  {fact.value}
                </dt>
                <dd className="mx-auto mt-2 max-w-[15rem] text-balance text-[15px] leading-snug text-ink-muted">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Section
          eyebrow={t.situations.eyebrow}
          heading={t.situations.heading}
          intro={t.situations.intro}
          className="pt-6 sm:pt-4"
        >
          <ul className="grid gap-x-10 md:grid-cols-3">
            {t.situations.items.map((item) => (
              <li key={item.label} className="border-t border-line/10 py-7">
                <a href={localize(item.href, lang)} className="group block">
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted transition-colors group-hover:text-accent-text">
                    {item.label}
                  </p>
                  <p className="mt-3 text-xl leading-snug text-heading">
                    {lang === "de" ? "„" : "“"}
                    {item.quote}
                    {lang === "de" ? "“" : "”"}
                  </p>
                </a>
              </li>
            ))}
          </ul>
          <ArrowLink href={localize("/cloud", lang)}>
            {t.situations.all}
          </ArrowLink>
        </Section>

        {/* one project in depth, like the first page of the CV */}
        <section className="bg-band">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <Label>{ref.eyebrow}</Label>
            <h2 className="mt-3 text-balance text-3xl font-bold leading-tight text-heading sm:text-4xl sm:leading-10">
              {ref.heading}
            </h2>
            <p className="mt-3 text-lg text-ink-muted">{ref.sub}</p>

            {/* wide diagram on larger screens, a short vertical one on phones */}
            <div className="mt-9 hidden overflow-x-auto rounded-3xl border border-line/10 bg-surface p-6 md:block">
              <DiagramSvg diagram={diagrams.platform} lang={lang} />
            </div>
            <div className="mt-8 rounded-[20px] border border-line/10 bg-surface p-4 md:hidden">
              <FlowBox lines={ref.flow.xurrent} />
              <FlowArrow label={ref.flow.starts} />
              <FlowFrame label={ref.flow.platformFrame}>
                <FlowBox lines={ref.flow.integration} highlight />
              </FlowFrame>
              <FlowArrow />
              <div className="grid grid-cols-2 gap-2">
                <FlowFrame label={ref.flow.cloudFrame}>
                  <FlowBox lines={ref.flow.cloud} />
                </FlowFrame>
                <FlowFrame label={ref.flow.netFrame}>
                  <FlowBox lines={ref.flow.net} highlight />
                </FlowFrame>
              </div>
              <p className="mt-3 text-center text-[13px] text-ink-muted">
                {ref.flow.back}
              </p>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div>
                <Label>{ref.before}</Label>
                <p className="mt-3 leading-relaxed">{ref.beforeText}</p>
              </div>
              <div>
                <Label>{ref.did}</Label>
                <ul className="mt-3 space-y-2.5">
                  {ref.bullets.map((bullet) => (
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
              <div>
                <Label>{ref.after}</Label>
                <p className="mt-3 leading-relaxed text-ink-bright">
                  {ref.afterText}
                </p>
              </div>
            </div>

            <figure className="mt-14 rounded-[20px] border border-line/10 bg-surface px-6 py-7 sm:px-8">
              <blockquote className="border-l-[3px] border-accent pl-6 text-lg leading-relaxed text-ink-bright sm:text-xl sm:leading-relaxed">
                {lang === "de" ? "„" : "“"}
                {quote.quote[lang]}
                {lang === "de" ? "“" : "”"}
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
          </div>
        </section>

        {/* the other projects: cards like the ones below, on the page colour */}
        <section>
          <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
            <Label>{t.more.eyebrow}</Label>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {t.more.items.map((item) => (
                <article key={item.title} className={`${liftCard} bg-surface`}>
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
                    {item.client}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-heading transition-colors group-hover:text-accent-text-hover">
                    {item.title}
                  </h3>
                  <p className="mt-4 flex-1 leading-relaxed">{item.text}</p>
                  <CardLink href={localize(item.href, lang)} title={item.title}>
                    {item.link}
                  </CardLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Section eyebrow={t.work.eyebrow} heading={t.work.heading}>
          <div className={`${liftCard} border-accent/40 bg-surface sm:p-9`}>
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:gap-12">
              <div>
                <Label>{t.work.start}</Label>
                <h3 className="mt-3 text-2xl font-bold text-heading transition-colors group-hover:text-accent-text-hover">
                  {t.work.check}
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed">
                  {t.work.checkText}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {t.work.checkScope}
                </p>
              </div>
              <div className="md:text-right">
                <p className="text-3xl font-bold text-heading">
                  {t.work.price}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  {t.work.priceNote}
                </p>
                <CardLink
                  href={localize("/cloud/system-check", lang)}
                  title={t.work.check}
                >
                  {t.work.details}
                </CardLink>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {t.work.others.map((item) => (
              <div key={item.title} className={`${liftCard} bg-surface`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-bold text-heading transition-colors group-hover:text-accent-text-hover">
                    {item.title}
                  </h3>
                  <p className="font-semibold text-accent-text">{item.price}</p>
                </div>
                <p className="mt-3 flex-1 leading-relaxed">{item.text}</p>
                <CardLink href={localize(item.href, lang)} title={item.title}>
                  {item.link}
                </CardLink>
              </div>
            ))}
          </div>
          <ArrowLink href={localize("/cloud", lang)}>{t.work.all}</ArrowLink>
        </Section>

        <ContactBox />
      </main>

      <Footer />
    </div>
  );
}
