import type { MetaFunction } from "react-router";
import ArrowLink from "~/components/site/arrowLink";
import ContactBox from "~/components/site/contactBox";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import { businessJsonLd, pageMeta } from "~/components/site/pageMeta";
import Section from "~/components/site/section";
import WaysOfWorking from "~/components/site/waysOfWorking";
import { CardLink, Label, liftCard } from "~/components/site/cards";
import MountainHero from "~/components/site/mountainHero";
import PlatformDiagram from "~/components/site/platformDiagram";
import ReferenceProject, { B } from "~/components/site/referenceProject";
import { calUrl } from "~/components/site/siteNav";
import { langFromParams, langLoader, localize, useLang } from "~/i18n";

// index: the pain in the hero, facts below the mountains, the situations
// clients recognise, one reference project in depth (before – what I did –
// after, with numbers), three more as teasers, how we work together, contact

export const loader = langLoader;

const text = {
  de: {
    title: "Hannes Schaletzky | Cloud & Integrationen",
    heading: "Pflegen Sie dieselben Daten an mehreren Stellen?",
    intro:
      "Ich verbinde Ihre Systeme, zum Beispiel Ticketsystem, Geräteverwaltung und Microsoft\u00a0365. Sie legen fest, wo welche Daten führend sind. Alles andere gleicht sich automatisch ab, in der Cloud wie im eigenen Netz. Bei blu betreue ich so heute 12\u00a0Integrationen für 7\u00a0Kunden.",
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
          href: "/leistungen/systemintegration",
        },
        {
          label: "On- und Offboarding",
          quote:
            "Beim Austritt vergisst jedes Mal jemand, ein Konto zu sperren.",
          href: "/leistungen/systemintegration",
        },
        {
          label: "Fristen",
          quote: "Schon wieder ist eine Kündigungsfrist durchgerutscht.",
          href: "/leistungen/systemintegration",
        },
        {
          label: "Migration nach AWS",
          quote:
            "Unsere App läuft auf Vercel. Für sensible Daten wollen wir eine eigene Umgebung.",
          href: "/leistungen/aws-migration",
        },
        {
          label: "Übernahme",
          quote:
            "Die Integration hat ein Ex-Kollege gebaut. Keiner traut sich ran.",
          href: "/leistungen/betrieb",
        },
        {
          label: "System-Check",
          quote: "Wir wissen nicht, ob unser System das Wachstum mitmacht.",
          href: "/leistungen/system-check",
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
        "8 Systeme an Xurrent angebunden, darunter Entra ID, Intune, Active Directory und ACMP",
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
    },
    more: {
      eyebrow: "Weitere Projekte",
      items: [
        {
          client: "tilde ventures",
          title: "Vorsorge-Plattform in der eigenen AWS-Umgebung",
          text: (
            <>
              Die Plattform läuft komplett in AWS, mit Staging vor Produktion.
              Auf dieser Testinfrastruktur hat das Team die Suite danach selbst
              von <B>536</B> auf über <B>2.000</B> Tests ausgebaut.
            </>
          ),
          link: "Zur Migration nach AWS",
          href: "/leistungen/aws-migration",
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
          href: "/leistungen/praxis/geraetebestand",
        },
        {
          client: "DigitalService des Bundes",
          title: "BundesIdent: Backend für digitale Identitäten",
          text: (
            <>
              Im Backend-Team habe ich die Anbindung an die eID-Infrastruktur
              mitgebaut, mit Rufbereitschaft im Betrieb. Im Pilot liefen über{" "}
              <B>30.000</B> Identifizierungen, etwa in der Grundsteuererklärung.
            </>
          ),
          link: "Code auf GitHub ansehen",
          href: "https://github.com/digitalservicebund/useid-backend-service",
        },
      ],
    },
  },
  en: {
    title: "Hannes Schaletzky | Freelance Software Engineer",
    heading: "Maintaining the same data in several places?",
    intro:
      "I connect your systems, for example ticketing, device management and Microsoft\u00a0365. You decide which system leads for which data. Everything else syncs automatically, in the cloud and in your own network. At blu, I run 12\u00a0integrations for 7\u00a0customers this way today.",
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
          href: "/leistungen/systemintegration",
        },
        {
          label: "On- and offboarding",
          quote:
            "When someone leaves, somebody always forgets to lock an account.",
          href: "/leistungen/systemintegration",
        },
        {
          label: "Deadlines",
          quote: "Another notice period has slipped through.",
          href: "/leistungen/systemintegration",
        },
        {
          label: "Migration to AWS",
          quote:
            "Our app runs on Vercel. For sensitive data we want our own environment.",
          href: "/leistungen/aws-migration",
        },
        {
          label: "Takeover",
          quote:
            "A former colleague built the integration. Nobody dares to touch it.",
          href: "/leistungen/betrieb",
        },
        {
          label: "System check",
          quote:
            "We don't know whether our system can keep up with our growth.",
          href: "/leistungen/system-check",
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
    },
    more: {
      eyebrow: "More projects",
      items: [
        {
          client: "tilde ventures",
          title: "Care directive platform in its own AWS environment",
          text: (
            <>
              The platform runs entirely on AWS, with staging ahead of
              production. On this test infrastructure the team then grew the
              suite from <B>536</B> to more than <B>2,000</B> tests on its own.
            </>
          ),
          link: "To the AWS migration",
          href: "/leistungen/aws-migration",
        },
        {
          client: "blu Systems · municipality",
          title: "One device inventory instead of three lists",
          text: (
            <>
              About <B>1,500</B> computers, <B>2,400</B> monitors and <B>800</B>{" "}
              mobile devices are now in <B>one</B> place: Xurrent. They are
              matched <B>three times a day</B>.
            </>
          ),
          link: "Read the full case study",
          href: "/leistungen/praxis/geraetebestand",
        },
        {
          client: "DigitalService (German Federal Government)",
          title: "BundesIdent: backend for digital identities",
          text: (
            <>
              In the backend team I helped build the connection to the eID
              infrastructure, with on-call duty in production. The pilot saw
              more than <B>30,000</B> identifications, for example in the
              property tax return.
            </>
          ),
          link: "See the code on GitHub",
          href: "https://github.com/digitalservicebund/useid-backend-service",
        },
      ],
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

export default function Index() {
  const lang = useLang();
  const t = text[lang];
  const ref = t.reference;

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <MountainHero
          heading={t.heading}
          intro={t.intro}
          cta={{ label: t.cta, href: calUrl }}
          fullScreen
        />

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
          <ArrowLink href={localize("/leistungen", lang)}>
            {t.situations.all}
          </ArrowLink>
        </Section>

        {/* one project in depth, like the first page of the CV */}
        <ReferenceProject
          eyebrow={ref.eyebrow}
          heading={ref.heading}
          sub={ref.sub}
          diagram={<PlatformDiagram />}
          labels={{ before: ref.before, did: ref.did, after: ref.after }}
          before={ref.beforeText}
          bullets={ref.bullets}
          after={ref.afterText}
          quoteName="Tien Hào Vu"
        />

        {/* the other projects: cards like the ones below, on the page colour */}
        <section>
          <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
            <Label>{t.more.eyebrow}</Label>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {t.more.items.map((item) => (
                <article key={item.title} className={`${liftCard} bg-surface`}>
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
                    {item.client}
                  </p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-heading transition-colors group-hover:text-accent-text-hover">
                    {item.title}
                  </h3>
                  <p className="mt-4 flex-1 leading-relaxed">{item.text}</p>
                  <CardLink
                    href={localize(item.href, lang)}
                    title={item.title}
                    external={item.href.startsWith("http")}
                  >
                    {item.link}
                  </CardLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <WaysOfWorking showAll />

        <ContactBox />
      </main>

      <Footer />
    </div>
  );
}
