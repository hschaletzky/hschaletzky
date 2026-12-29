import type { MetaFunction } from "react-router";
import { calUrl } from "~/components/site/siteNav";
import ClimbSteps from "~/components/site/climbSteps";
import { useContactLinks } from "~/components/site/contactTopic";
import { pageMeta, serviceJsonLd } from "~/components/site/pageMeta";
import PricingSection from "~/components/site/pricingSection";
import ReferenceProject from "~/components/site/referenceProject";
import Section from "~/components/site/section";
import ServicePage, {
  Situations,
  SystemCards,
} from "~/components/site/servicePage";
import { langFromPath, localize, useLang } from "~/i18n";

// service page for operations and on-call, after the template of the start
// page: the pain as a question, situations, possible tasks, a real incident
// at blu as reference, process (taking over a system needs a handover),
// price, FAQ
const text = {
  de: {
    title: "Betrieb & Rufbereitschaft für Cloud-Systeme | Hannes Schaletzky",
    description:
      "Ich betreue Ihr Cloud-System im laufenden Betrieb, auch wenn es jemand anderes gebaut hat. Monitoring, Updates und Hilfe bei Störungen, als Monatspauschale.",
    hero: {
      heading: "Wer kümmert sich, wenn Ihr System nachts ausfällt?",
      intro:
        "Ich behalte Ihr System im Blick, halte es aktuell und helfe, wenn etwas hakt. Auch wenn jemand anderes es gebaut hat. Die blu-Plattform betreue ich seit 2024.",
      cta: "Kostenloses Erstgespräch buchen",
    },
    situations: {
      eyebrow: "Typische Lagen",
      heading: "Kommt Ihnen das bekannt vor?",
      items: [
        "Wer das System gebaut hat, ist nicht mehr da.",
        "Von einem Ausfall erfahren wir erst, wenn sich ein Kunde meldet.",
        "Updates schieben wir seit Monaten vor uns her.",
        "Wenn unser einziger Admin im Urlaub ist, hoffen wir, dass nichts passiert.",
      ],
    },
    tasks: {
      eyebrow: "Mögliche Aufgaben",
      heading: "Was dazugehören kann.",
      intro: "Was genau dazugehört, legen wir gemeinsam im Erstgespräch fest.",
      items: [
        {
          title: "Monitoring",
          products: ["Grafana", "CloudWatch", "Alarme"],
          text: "Ihr System wird überwacht, damit Probleme früh auffallen.",
        },
        {
          title: "Rufbereitschaft",
          products: ["Opsgenie", "nachts", "Wochenende"],
          text: "Auf Wunsch auch außerhalb der Bürozeiten erreichbar.",
        },
        {
          title: "Störungen",
          products: ["Ursache", "Postmortem"],
          text: "Ich behebe die Ursache und halte fest, was wir daraus lernen.",
        },
        {
          title: "Updates",
          products: ["Betriebssystem", "Abhängigkeiten"],
          text: "Ihr System bleibt aktuell, bekannte Lücken werden geschlossen.",
        },
        {
          title: "Backups",
          products: ["Prüfung", "Wiederherstellung"],
          text: "Ich prüfe, ob Backups laufen und sich einspielen lassen.",
        },
        {
          title: "Kosten",
          products: ["Cloud-Rechnung"],
          text: "Ich beobachte die laufenden Kosten und melde Auffälligkeiten.",
        },
        {
          title: "Anpassungen",
          products: ["kleine Änderungen"],
          text: "Kleinere Änderungen und Erweiterungen im laufenden Betrieb.",
        },
        {
          title: "Doku",
          products: ["Zugänge", "Abläufe"],
          text: "Änderungen werden dokumentiert und bleiben nachvollziehbar.",
        },
      ],
    },
    reference: {
      eyebrow: "Referenzprojekt",
      heading: "Eine Störung beim Kunden, früh erkannt.",
      sub: "blu Systems GmbH · Betrieb der Integrationsplattform seit 2024",
      labels: {
        before: "Was passiert ist",
        did: "Was ich gemacht habe",
        after: "Ergebnis",
      },
      before:
        "Bei einem Kunden startete sich eine Integration immer wieder selbst neu. Der Grund: Schrieb sie nach einem Lauf ihren Status zurück ins Ticket, wertete Xurrent das als Änderung und startete sie erneut.",
      bullets: [
        "Eigene Alarmregel auf die Startfrequenz, die nach fünf Durchläufen anschlug",
        "Ursache gefunden: Das eigene Zurückschreiben löste den nächsten Start aus",
        "Sperre in der Engine eingebaut, die eigene Schreibvorgänge erkennt",
        "Logs und Monitoring an einer Stelle, in Grafana Cloud",
      ],
      results: [
        {
          label: "Erkannt",
          value: "5",
          valueLabel: "Starts in 15 Minuten",
          text: "Ab dann schlägt der Alarm an. So fiel die Schleife nach fünf Durchläufen auf.",
        },
        {
          label: "Behoben",
          value: "90",
          valueLabel: "Sekunden Sperre",
          text: "Hat eine Integration gerade selbst ins Ticket geschrieben, startet sie danach nicht erneut.",
        },
        {
          label: "Betrieb",
          value: "12",
          valueLabel: "Integrationen für 7 Kunden",
          text: "Seit 2024 im Betrieb und von mir betreut.",
        },
      ],
    },
    stepsEyebrow: "Ablauf",
    stepsHeading: "Vom Erstgespräch zum laufenden Betrieb.",
    steps: [
      {
        title: "Erstgespräch",
        text: "Wir besprechen Ihr System und was Ihnen im Betrieb wichtig ist.",
      },
      {
        title: "Einarbeitung",
        text: "Ich verschaffe mir einen Überblick über System, Zugänge und Doku.",
      },
      {
        title: "Übergabe",
        text: "Zugänge, Alarme und Zuständigkeiten gehen geordnet an mich über.",
      },
      {
        title: "Laufender Betrieb",
        text: "Ich kümmere mich wie vereinbart und halte Sie auf dem Laufenden.",
      },
    ],
    pricingEyebrow: "Preis",
    pricingHeading:
      "Feste monatliche Pauschale nach dem kostenlosen Erstgespräch.",
    featuresLabel: "Enthalten",
    packages: [
      {
        name: "Betrieb & Rufbereitschaft",
        description:
          "Im Erstgespräch legen wir fest, was dazugehört. Danach bekommen Sie eine feste monatliche Pauschale.",
        features: [
          "Gemeinsam festgelegte Aufgaben",
          "Ein fester Ansprechpartner",
          "Rufbereitschaft auf Wunsch",
          "Vertraulich, auf Wunsch mit NDA",
        ],
        cta: { label: "Kostenloses Erstgespräch buchen", href: calUrl },
      },
    ],
    faqHeading: "Gut zu wissen.",
    faqs: [
      {
        question: "Wie schnell reagieren Sie bei Störungen?",
        answer:
          "Das vereinbaren wir gemeinsam, je nachdem, wie kritisch Ihr System ist und ob Sie Rufbereitschaft brauchen.",
      },
      {
        question: "Was, wenn das System schlecht dokumentiert ist?",
        answer:
          "Dann arbeite ich mich ein und halte fest, was ich dabei lerne. Wie lange das dauert, hängt vom System ab.",
      },
      {
        question: "Ist der Betrieb kündbar?",
        answer: "Ja. Laufzeit und Kündigungsfrist vereinbaren wir gemeinsam.",
      },
      {
        question: "Arbeiten Sie mit unserem Team zusammen?",
        answer:
          "Gern. Ich kann den Betrieb ganz übernehmen oder Ihr Team unterstützen, zum Beispiel als Vertretung.",
      },
    ],
    more: "Alle Leistungen im Überblick",
  },
  en: {
    title: "Operations & on-call for cloud systems | Hannes Schaletzky",
    description:
      "I look after your cloud system in production, even if someone else built it. Monitoring, updates and help with incidents, for a monthly fee.",
    hero: {
      heading: "Who takes care of it when your system fails at night?",
      intro:
        "I keep an eye on your system, keep it up to date and help when something goes wrong. Even if someone else built it. I have been running the blu platform since 2024.",
      cta: "Book a free intro call",
    },
    situations: {
      eyebrow: "Typical situations",
      heading: "Does this sound familiar?",
      items: [
        "Whoever built the system is no longer around.",
        "We only hear about an outage when a customer gets in touch.",
        "We've been putting off updates for months.",
        "When our only admin is on holiday, we hope nothing happens.",
      ],
    },
    tasks: {
      eyebrow: "Possible tasks",
      heading: "What can be part of it.",
      intro: "We decide together in the intro call what exactly is included.",
      items: [
        {
          title: "Monitoring",
          products: ["Grafana", "CloudWatch", "Alerts"],
          text: "Your system is monitored so problems show up early.",
        },
        {
          title: "On-call",
          products: ["Opsgenie", "nights", "weekends"],
          text: "Reachable outside office hours if you need it.",
        },
        {
          title: "Incidents",
          products: ["Root cause", "Postmortem"],
          text: "I fix the cause and write down what we learn from it.",
        },
        {
          title: "Updates",
          products: ["Operating system", "Dependencies"],
          text: "Your system stays up to date, known vulnerabilities get patched.",
        },
        {
          title: "Backups",
          products: ["Checks", "Restore"],
          text: "I check that backups run and can be restored.",
        },
        {
          title: "Costs",
          products: ["Cloud bill"],
          text: "I keep an eye on running costs and flag anything unusual.",
        },
        {
          title: "Changes",
          products: ["Small changes"],
          text: "Smaller changes and extensions while the system runs.",
        },
        {
          title: "Docs",
          products: ["Access", "Procedures"],
          text: "Changes are documented and stay traceable.",
        },
      ],
    },
    reference: {
      eyebrow: "Reference project",
      heading: "An incident at a customer, caught early.",
      sub: "blu Systems GmbH · running the integration platform since 2024",
      labels: {
        before: "What happened",
        did: "What I did",
        after: "Result",
      },
      before:
        "At one customer, an integration kept restarting itself. The reason: when it wrote its status back to the ticket after a run, Xurrent treated that as a change and started it again.",
      bullets: [
        "My own alert rule on the start frequency, which fired after five runs",
        "Found the cause: its own write-back triggered the next start",
        "Built a gate into the engine that recognises its own writes",
        "Logs and monitoring in one place, in Grafana Cloud",
      ],
      results: [
        {
          label: "Caught",
          value: "5",
          valueLabel: "starts in 15 minutes",
          text: "From there the alert fires. That's how the loop showed up after five runs.",
        },
        {
          label: "Fixed",
          value: "90",
          valueLabel: "second gate",
          text: "If an integration has just written to the ticket itself, it doesn't start again.",
        },
        {
          label: "Operations",
          value: "12",
          valueLabel: "integrations for 7 customers",
          text: "Running since 2024 and looked after by me.",
        },
      ],
    },
    stepsEyebrow: "Process",
    stepsHeading: "From intro call to running operations.",
    steps: [
      {
        title: "Intro call",
        text: "We talk about your system and what matters to you in operations.",
      },
      {
        title: "Getting to know it",
        text: "I get an overview of the system, access and docs.",
      },
      {
        title: "Handover",
        text: "Access, alerts and responsibilities move over to me in an orderly way.",
      },
      {
        title: "Running operations",
        text: "I take care of things as agreed and keep you posted.",
      },
    ],
    pricingEyebrow: "Price",
    pricingHeading: "A fixed monthly fee after the free intro call.",
    featuresLabel: "Included",
    packages: [
      {
        name: "Operations & on-call",
        description:
          "In the intro call we agree on what's included. After that you get a fixed monthly fee.",
        features: [
          "Jointly agreed tasks",
          "One fixed contact person",
          "On-call if you like",
          "Confidential, with an NDA if you like",
        ],
        cta: { label: "Book a free intro call", href: calUrl },
      },
    ],
    faqHeading: "Good to know.",
    faqs: [
      {
        question: "How fast do you respond to incidents?",
        answer:
          "We agree on that together, depending on how critical your system is and whether you need on-call support.",
      },
      {
        question: "What if the system is poorly documented?",
        answer:
          "Then I get to know it and write down what I learn along the way. How long that takes depends on the system.",
      },
      {
        question: "Can operations be cancelled?",
        answer: "Yes. We agree on the term and notice period together.",
      },
      {
        question: "Do you work with our team?",
        answer:
          "Happily. I can take over operations completely or support your team, for example as a stand-in.",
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
      path: "/leistungen/betrieb",
      image: "leistungen-betrieb",
      lang,
    }),
    serviceJsonLd({
      name:
        lang === "de" ? "Betrieb & Rufbereitschaft" : "Operations & on-call",
      description: text[lang].description,
      path: "/leistungen/betrieb",
      lang,
      faqs: text[lang].faqs,
    }),
  ];
};

export default function Betrieb() {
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
      faqOnBand
    >
      <Situations
        eyebrow={t.situations.eyebrow}
        heading={t.situations.heading}
        items={t.situations.items}
      />

      <SystemCards
        eyebrow={t.tasks.eyebrow}
        heading={t.tasks.heading}
        intro={t.tasks.intro}
        items={t.tasks.items}
      />

      <ReferenceProject
        eyebrow={ref.eyebrow}
        heading={ref.heading}
        sub={ref.sub}
        labels={ref.labels}
        before={ref.before}
        bullets={ref.bullets}
        results={ref.results}
        quoteName="Tien Hào Vu"
        className=""
      />

      {/* process */}
      <Section
        eyebrow={t.stepsEyebrow}
        heading={t.stepsHeading}
        className="bg-band"
      >
        <ClimbSteps steps={t.steps} hillClass="fill-surface" />
      </Section>

      <PricingSection
        eyebrow={t.pricingEyebrow}
        heading={t.pricingHeading}
        packages={t.packages}
        featuresLabel={t.featuresLabel}
        more={{
          label: t.more,
          href: `${localize("/leistungen", lang)}#leistungen`,
        }}
      />
    </ServicePage>
  );
}
