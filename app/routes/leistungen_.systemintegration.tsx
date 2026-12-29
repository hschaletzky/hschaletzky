import type { MetaFunction } from "react-router";
import { calUrl } from "~/components/site/siteNav";
import ArrowLink from "~/components/site/arrowLink";
import { useContactLinks } from "~/components/site/contactTopic";
import { pageMeta, serviceJsonLd } from "~/components/site/pageMeta";
import PlatformDiagram from "~/components/site/platformDiagram";
import PricingSection from "~/components/site/pricingSection";
import ReferenceProject from "~/components/site/referenceProject";
import ServicePage, {
  Situations,
  SystemCards,
} from "~/components/site/servicePage";
import { langFromPath, localize, useLang } from "~/i18n";

// service page for system integration, after the template of the start page:
// the pain as a question, situations, what I connect, the blu platform with
// before – what I did – what blu gets out of it (revenue, risk, cost),
// price, FAQ
const text = {
  de: {
    title: "Systemintegration: Xurrent, Intune & Microsoft | Hannes Schaletzky",
    description:
      "Ich verbinde ITSM, MDM und Microsoft-Umgebungen wie Xurrent, Intune und Entra ID, auch hinter der Firewall. Festpreis nach kostenlosem Erstgespräch.",
    hero: {
      heading: "Was kostet Sie eine fehlende Integration?",
      intro:
        "Meist mehr, als man denkt: Arbeitszeit, offene Zugänge und Aufträge, die Sie absagen müssen. Ich verbinde Ticketsystem, Geräteverwaltung und Benutzerkonten, damit ein Ticket genügt.",
      cta: "Kostenloses Erstgespräch buchen",
    },
    situations: {
      eyebrow: "Typische Lagen",
      heading: "Kommt Ihnen das bekannt vor?",
      items: [
        "Ein Kunde fragt nach einer Anbindung an Intune, und Sie müssen passen.",
        "Ein neuer Mitarbeiter wartet am ersten Tag auf Laptop und Postfach.",
        "Am letzten Arbeitstag muss jemand an mehreren Stellen Zugänge sperren.",
        "Vor dem Audit sucht Ihr Team, welche Geräte wirklich im Einsatz sind.",
      ],
    },
    systemsEyebrow: "Was ich verbinde",
    systemsHeading: "Systeme, die ich kenne.",
    systems: [
      {
        title: "Ticketsystem",
        products: ["Xurrent (früher 4me)"],
        text: "Die zentrale Stelle: Ein Ticket startet den Ablauf, das Ergebnis steht danach im Ticket.",
      },
      {
        title: "Geräteverwaltung",
        products: ["Intune", "ACMP", "MobiVisor"],
        text: "Geräte landen automatisch und aktuell als Assets im Ticketsystem.",
      },
      {
        title: "Microsoft 365",
        products: ["Entra ID", "Exchange"],
        text: "Konten, Gruppen und Postfächer entstehen, ändern sich oder werden gesperrt, per Ticket.",
      },
      {
        title: "Kundennetz",
        products: ["Active Directory", "Datenbanken"],
        text: "Hinter der Firewall, erreicht über einen Mid-Server, nur mit ausgehenden Verbindungen.",
      },
    ],
    reference: {
      eyebrow: "Referenzprojekt",
      heading: "Eine Plattform für alle Xurrent-Integrationen.",
      sub: "blu Systems GmbH · allein entwickelt, bis heute betreut",
      labels: {
        before: "Vorher",
        did: "Was ich gemacht habe",
        after: "Was blu davon hat",
      },
      before:
        "Ohne eigene Integrationen war blu auf teure externe Anbieter angewiesen und musste einzelne Projekte absagen.",
      bullets: [
        "8 Systeme an Xurrent angebunden, darunter Entra ID, Intune, Active Directory und ACMP",
        "On- und Offboarding per Ticket, in der Cloud und im Kundennetz",
        "Fehler landen als Rückmeldung direkt im Ticket in Xurrent",
      ],
      results: [
        {
          label: "Umsatz",
          value: "12",
          valueLabel: "Integrationen für 7 Kunden",
          text: "Statt Projekte abzusagen, nimmt blu sie heute an.",
        },
        {
          label: "Risiko",
          value: "17",
          valueLabel: "Schritte im On- und Offboarding",
          text: "Beim Austritt sperrt ein Ticket die Zugänge, jedes Ergebnis steht im Ticket.",
        },
        {
          label: "Kosten",
          value: "0",
          valueLabel: "Integrationen extern eingekauft",
          text: "blu entwickelt sie heute selbst, auch solche, die es im Xurrent App Store nicht gab.",
        },
      ],
      caseLink: "Praxisbeispiel lesen: Gerätebestand",
    },
    pricingEyebrow: "Preis",
    pricingHeading: "Fester Preis nach dem kostenlosen Erstgespräch.",
    featuresLabel: "Enthalten",
    packages: [
      {
        name: "Systemintegration",
        description:
          "Im Erstgespräch klären wir, was verbunden werden soll. Danach bekommen Sie einen festen Preis, bevor es losgeht.",
        features: [
          "Gemeinsam festgelegter Umfang",
          "Fester Preis vor dem Start",
          "Übergabe an Ihr Team oder Betrieb durch mich",
          "Vertraulich, auf Wunsch mit NDA",
        ],
        cta: { label: "Kostenloses Erstgespräch buchen", href: calUrl },
      },
    ],
    faqHeading: "Gut zu wissen.",
    faqs: [
      {
        question: "Was, wenn ein System keine API hat?",
        answer:
          "Dann suchen wir andere Wege, etwa Exporte, Datenbankzugriffe oder Skripte direkt im Netzwerk. Im Erstgespräch klären wir, was möglich ist.",
      },
      {
        question: "Wer betreibt die Integration danach?",
        answer:
          "Entweder Ihr Team nach einer Übergabe mit Doku, oder ich übernehme den Betrieb, auf Wunsch mit Rufbereitschaft.",
      },
      {
        question: "Wie erreichen Sie Systeme hinter unserer Firewall?",
        answer:
          "Über einen Mid-Server in Ihrem Netz. Er baut die Verbindung von innen nach außen auf, über HTTPS. Eingehende Verbindungen braucht es dafür nicht.",
      },
      {
        question: "Was passiert, wenn eine Integration fehlschlägt?",
        answer:
          "Der Fehler landet als Rückmeldung im Ticket, Ihr Team sieht ihn dort sofort. Auf Wunsch kümmere ich mich im Betrieb darum.",
      },
    ],
    more: "Alle Leistungen im Überblick",
  },
  en: {
    title:
      "System integration: Xurrent, Intune & Microsoft | Hannes Schaletzky",
    description:
      "I connect ITSM, MDM and Microsoft environments such as Xurrent, Intune and Entra ID, including behind the firewall. Fixed price after a free intro call.",
    hero: {
      heading: "What does a missing integration cost you?",
      intro:
        "Usually more than you think: working time, access left open and orders you have to turn down. I connect ticketing, device management and user accounts so a ticket is all it takes.",
      cta: "Book a free intro call",
    },
    situations: {
      eyebrow: "Typical situations",
      heading: "Does this sound familiar?",
      items: [
        "A customer asks for an Intune integration, and you have to pass.",
        "A new hire waits for a laptop and a mailbox on day one.",
        "On someone's last day, access has to be removed in several places.",
        "Before the audit, your team hunts for the devices really in use.",
      ],
    },
    systemsEyebrow: "What I connect",
    systemsHeading: "Systems I know.",
    systems: [
      {
        title: "Ticketing",
        products: ["Xurrent (formerly 4me)"],
        text: "The central place: a ticket starts the workflow, and the result ends up in the ticket.",
      },
      {
        title: "Device management",
        products: ["Intune", "ACMP", "MobiVisor"],
        text: "Devices show up automatically and up to date as assets in the ticketing system.",
      },
      {
        title: "Microsoft 365",
        products: ["Entra ID", "Exchange"],
        text: "Accounts, groups and mailboxes are created, changed or blocked by ticket.",
      },
      {
        title: "Customer network",
        products: ["Active Directory", "Databases"],
        text: "Behind the firewall, reached through a mid server, with outbound connections only.",
      },
    ],
    reference: {
      eyebrow: "Reference project",
      heading: "One platform for all Xurrent integrations.",
      sub: "blu Systems GmbH · built single-handedly, still run by me",
      labels: {
        before: "Before",
        did: "What I did",
        after: "What blu gets out of it",
      },
      before:
        "Without integrations of its own, blu depended on expensive external providers and had to turn some projects down.",
      bullets: [
        "8 systems connected to Xurrent, including Entra ID, Intune, Active Directory and ACMP",
        "On- and offboarding by ticket, in the cloud and in the customer network",
        "Errors come back as feedback right in the Xurrent ticket",
      ],
      results: [
        {
          label: "Revenue",
          value: "12",
          valueLabel: "integrations for 7 customers",
          text: "Instead of turning projects down, blu now takes them on.",
        },
        {
          label: "Risk",
          value: "17",
          valueLabel: "automated steps in on- and offboarding",
          text: "When someone leaves, a ticket removes their access, every result is in the ticket.",
        },
        {
          label: "Cost",
          value: "0",
          valueLabel: "integrations bought in from outside",
          text: "blu builds them itself today, including ones the Xurrent App Store didn't have.",
        },
      ],
      caseLink: "Read the case study: device inventory",
    },
    pricingEyebrow: "Price",
    pricingHeading: "A fixed price after the free intro call.",
    featuresLabel: "Included",
    packages: [
      {
        name: "System integration",
        description:
          "In the intro call we clarify what should be connected. After that you get a fixed price before anything starts.",
        features: [
          "Jointly agreed scope",
          "Fixed price before the start",
          "Handover to your team or operations by me",
          "Confidential, with an NDA if you like",
        ],
        cta: { label: "Book a free intro call", href: calUrl },
      },
    ],
    faqHeading: "Good to know.",
    faqs: [
      {
        question: "What if a system has no API?",
        answer:
          "Then we look for other ways, such as exports, database access or scripts right inside the network. In the intro call we clarify what's possible.",
      },
      {
        question: "Who runs the integration afterwards?",
        answer:
          "Either your team after a handover with docs, or I take over operations, with on-call support if you need it.",
      },
      {
        question: "How do you reach systems behind our firewall?",
        answer:
          "Through a mid server in your network. It opens the connection from the inside out, over HTTPS. No inbound connections are needed for this.",
      },
      {
        question: "What happens when an integration fails?",
        answer:
          "The error comes back as feedback in the ticket, so your team sees it right away. If you like, I take care of it as part of operations.",
      },
    ],
    more: "All services at a glance",
  },
};

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return [
    ...pageMeta({
      title: text[lang].title,
      description: text[lang].description,
      path: "/leistungen/systemintegration",
      image: "leistungen-systemintegration",
      lang,
    }),
    serviceJsonLd({
      name: lang === "de" ? "Systemintegration" : "System integration",
      description: text[lang].description,
      path: "/leistungen/systemintegration",
      lang,
      faqs: text[lang].faqs,
    }),
  ];
};

export default function Systemintegration() {
  const lang = useLang();
  const t = text[lang];
  const ref = t.reference;
  const links = useContactLinks();

  return (
    <ServicePage
      hero={{
        heading: t.hero.heading,
        intro: t.hero.intro,
        cta: { label: t.hero.cta, href: links.cal },
      }}
      faq={{ heading: t.faqHeading, faqs: t.faqs }}
    >
      <Situations
        eyebrow={t.situations.eyebrow}
        heading={t.situations.heading}
        items={t.situations.items}
      />

      <SystemCards
        eyebrow={t.systemsEyebrow}
        heading={t.systemsHeading}
        items={t.systems}
      />

      <ReferenceProject
        eyebrow={ref.eyebrow}
        heading={ref.heading}
        sub={ref.sub}
        diagram={<PlatformDiagram />}
        labels={ref.labels}
        before={ref.before}
        bullets={ref.bullets}
        results={ref.results}
        quoteName="Tien Hào Vu"
        className=""
      >
        <ArrowLink href={localize("/leistungen/praxis/geraetebestand", lang)}>
          {ref.caseLink}
        </ArrowLink>
      </ReferenceProject>

      <PricingSection
        eyebrow={t.pricingEyebrow}
        heading={t.pricingHeading}
        packages={t.packages}
        featuresLabel={t.featuresLabel}
        className="bg-band"
        more={{
          label: t.more,
          href: `${localize("/leistungen", lang)}#leistungen`,
        }}
      />
    </ServicePage>
  );
}
