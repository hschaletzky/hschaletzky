import type { MetaFunction } from "react-router";
import { Label } from "~/components/site/cards";
import ClimbSteps from "~/components/site/climbSteps";
import { useContactLinks } from "~/components/site/contactTopic";
import { pageMeta, serviceJsonLd } from "~/components/site/pageMeta";
import PricingSection from "~/components/site/pricingSection";
import Section from "~/components/site/section";
import ServicePage, {
  Situations,
  SystemCards,
} from "~/components/site/servicePage";
import { calUrl } from "~/components/site/siteNav";
import { langFromPath, localize, useLang } from "~/i18n";

// service page for the system check, the paid way in, after the template of
// the start page: the pain as a question, situations, possible focus areas, a
// sample report instead of a reference project (no real client), process,
// price, FAQ
const text = {
  de: {
    title: "System-Check für Cloud & Integrationen | Hannes Schaletzky",
    description:
      "Ich prüfe Ihr System, Ihre Infrastruktur oder Ihre Pläne vor einem Umbau oder einer Migration. Mit Bericht und Besprechung, zum Festpreis.",
    hero: {
      heading: "Wie steht es wirklich um Ihr System?",
      intro:
        "Ich schaue mir Ihr System an und sage Ihnen schriftlich, wo Risiken liegen, was es kostet und was als Nächstes kommen sollte. Ab 1.600\u00a0€, angerechnet, wenn daraus ein Projekt wird.",
      cta: "Kostenloses Erstgespräch buchen",
    },
    situations: {
      eyebrow: "Typische Lagen",
      heading: "Kommt Ihnen das bekannt vor?",
      items: [
        "Wer das System gebaut hat, ist nicht mehr im Haus.",
        "Die Cloud-Rechnung steigt jeden Monat, und keiner weiß genau, warum.",
        "Die Migration steht an, aber niemand weiß, was alles daran hängt.",
        "Im Team gibt es zwei Meinungen, und die Entscheidung liegt seit Wochen.",
      ],
    },
    focus: {
      eyebrow: "Was ich mir anschaue",
      heading: "Mögliche Schwerpunkte.",
      intro:
        "Was genau ich mir anschaue, legen wir gemeinsam im Erstgespräch fest.",
      items: [
        {
          title: "Architektur",
          products: ["Datenflüsse", "Infrastruktur als Code", "Skalierung"],
          text: "Wie die Teile zusammenhängen und was bei mehr Last passiert.",
        },
        {
          title: "Sicherheit",
          products: ["Zugriffe", "Secrets", "offene Stellen"],
          text: "Wer worauf zugreifen kann und wo es Lücken gibt.",
        },
        {
          title: "Kosten",
          products: ["Cloud-Rechnung", "ungenutzte Ressourcen"],
          text: "Wofür Sie bezahlen und wo sich sparen lässt.",
        },
        {
          title: "Betrieb",
          products: ["Monitoring", "Deployment", "Tests"],
          text: "Ob Fehler auffallen und wie sicher Änderungen live gehen.",
        },
      ],
    },
    report: {
      eyebrow: "Beispielbericht",
      heading: "So sieht Ihr Ergebnis aus.",
      sub: "Ein Beispiel mit typischen Befunden, kein echter Kunde.",
      structureLabel: "Aufbau des Berichts",
      structure: [
        "Zusammenfassung auf einer Seite",
        "Befunde mit Ampel",
        "Kosten und wo sich sparen lässt",
        "Nächste Schritte, nach Priorität",
      ],
      findingsLabel: "Beispiel-Befunde",
      risk: "Risiko",
      advice: "Empfehlung",
      findings: [
        {
          level: "high",
          levelLabel: "Hoch",
          title: "Zugangsschlüssel liegen im Code",
          risk: "Wer den Code sieht, kommt an Ihre Systeme, auch ehemalige Mitarbeitende.",
          advice:
            "Schlüssel in einen Secrets Manager verschieben und die alten austauschen.",
        },
        {
          level: "medium",
          levelLabel: "Mittel",
          title: "Keine getrennte Testumgebung",
          risk: "Änderungen werden direkt am Livesystem ausprobiert.",
          advice:
            "Eine Staging-Umgebung, die der Produktion gleicht, und Deployments nur über eine Pipeline.",
        },
        {
          level: "medium",
          levelLabel: "Mittel",
          title: "Logs ohne Ablaufdatum",
          risk: "Personenbezogene Daten bleiben länger gespeichert als nötig, und die Kosten wachsen mit.",
          advice: "Eine Aufbewahrungsfrist festlegen, zum Beispiel 30 Tage.",
        },
        {
          level: "ok",
          levelLabel: "In Ordnung",
          title: "Backups laufen und sind getestet",
          risk: "Kein Handlungsbedarf.",
          advice: "So lassen und den Test einmal im Jahr wiederholen.",
        },
      ],
    },
    stepsEyebrow: "Ablauf",
    stepsHeading: "Von den Unterlagen zur Besprechung.",
    steps: [
      {
        title: "Unterlagen & Zugänge",
        text: "Sie geben mir Zugang zu dem, was wir uns gemeinsam anschauen wollen.",
      },
      {
        title: "Analyse",
        text: "Ich gehe die vereinbarten Schwerpunkte in Ruhe durch.",
      },
      {
        title: "Bericht",
        text: "Sie bekommen einen schriftlichen Bericht mit meinen Empfehlungen.",
      },
      {
        title: "Besprechung",
        text: "Wir gehen die Ergebnisse gemeinsam durch und klären die nächsten Schritte.",
      },
    ],
    pricingEyebrow: "Preis",
    pricingHeading: "Ein klarer Einstieg zum festen Preis.",
    featuresLabel: "Enthalten",
    packages: [
      {
        name: "System-Check",
        description:
          "Im Grundpreis: eine Integration oder ein AWS-Konto. Größere Systeme bekommen vorher einen festen Preis.",
        price: "ab 1.600 €",
        priceNote: "zzgl. MwSt., je nach Größe des Systems",
        features: [
          "Gemeinsam festgelegte Schwerpunkte",
          "Schriftlicher Bericht mit Empfehlungen",
          "Gespräch von 60 Minuten zum Ergebnis",
          "Wird daraus ein Projekt, rechne ich den Betrag an",
          "Vertraulich, auf Wunsch mit NDA",
        ],
        cta: { label: "Kostenloses Erstgespräch buchen", href: calUrl },
      },
    ],
    faqHeading: "Gut zu wissen.",
    faqs: [
      {
        question: "Brauchen Sie Zugang zu unseren Systemen?",
        answer:
          "Das hängt von den Schwerpunkten ab. Was ich genau brauche, klären wir vorab im Erstgespräch.",
      },
      {
        question: "Unterschreiben Sie ein NDA?",
        answer: "Ja, auf Wunsch auch schon vor dem Erstgespräch.",
      },
      {
        question: "Setzen Sie die Empfehlungen auch um?",
        answer:
          "Gern, das muss aber nicht sein. Sie können die Empfehlungen auch selbst oder mit Ihrem Team angehen.",
      },
      {
        question: "Was, wenn alles gut ist?",
        answer:
          "Dann steht genau das im Bericht, und Sie haben es schwarz auf weiß. Auch das ist ein Ergebnis.",
      },
    ],
    more: "Alle Leistungen im Überblick",
  },
  en: {
    title: "System check for cloud & integrations | Hannes Schaletzky",
    description:
      "I review your system, infrastructure or plans before a rebuild or a migration. With a report and a call, at a fixed price.",
    hero: {
      heading: "How is your system really doing?",
      intro:
        "I look at your system and tell you in writing where the risks are, what it costs and what should come next. From €1,600, credited if it turns into a project.",
      cta: "Book a free intro call",
    },
    situations: {
      eyebrow: "Typical situations",
      heading: "Does this sound familiar?",
      items: [
        "Whoever built the system has left the company.",
        "The cloud bill goes up every month, and nobody knows exactly why.",
        "The migration is coming, but nobody knows everything that depends on it.",
        "The team has two opinions, and the decision has been stuck for weeks.",
      ],
    },
    focus: {
      eyebrow: "What I look at",
      heading: "Possible focus areas.",
      intro: "We decide together in the intro call what exactly I look at.",
      items: [
        {
          title: "Architecture",
          products: ["Data flows", "Infrastructure as code", "Scaling"],
          text: "How the parts fit together and what happens under more load.",
        },
        {
          title: "Security",
          products: ["Access", "Secrets", "Open gaps"],
          text: "Who can access what, and where there are gaps.",
        },
        {
          title: "Costs",
          products: ["Cloud bill", "Unused resources"],
          text: "What you're paying for and where you can save.",
        },
        {
          title: "Operations",
          products: ["Monitoring", "Deployment", "Tests"],
          text: "Whether errors get noticed and how safely changes go live.",
        },
      ],
    },
    report: {
      eyebrow: "Sample report",
      heading: "This is what you get.",
      sub: "An example with typical findings, not a real client.",
      structureLabel: "Structure of the report",
      structure: [
        "Summary on one page",
        "Findings with a traffic light",
        "Costs and where to save",
        "Next steps, by priority",
      ],
      findingsLabel: "Sample findings",
      risk: "Risk",
      advice: "Recommendation",
      findings: [
        {
          level: "high",
          levelLabel: "High",
          title: "Access keys are stored in the code",
          risk: "Anyone who sees the code can reach your systems, former staff included.",
          advice:
            "Move the keys to a secrets manager and replace the old ones.",
        },
        {
          level: "medium",
          levelLabel: "Medium",
          title: "No separate test environment",
          risk: "Changes are tried out directly on the live system.",
          advice:
            "A staging environment that matches production, and deployments only through a pipeline.",
        },
        {
          level: "medium",
          levelLabel: "Medium",
          title: "Logs never expire",
          risk: "Personal data is kept longer than needed, and costs keep growing.",
          advice: "Set a retention period, for example 30 days.",
        },
        {
          level: "ok",
          levelLabel: "Fine",
          title: "Backups run and are tested",
          risk: "No action needed.",
          advice: "Keep it that way and repeat the test once a year.",
        },
      ],
    },
    stepsEyebrow: "Process",
    stepsHeading: "From documents to the debrief.",
    steps: [
      {
        title: "Documents & access",
        text: "You give me access to what we want to look at together.",
      },
      {
        title: "Analysis",
        text: "I go through the agreed focus areas carefully.",
      },
      {
        title: "Report",
        text: "You get a written report with my recommendations.",
      },
      {
        title: "Debrief",
        text: "We go through the results together and agree on next steps.",
      },
    ],
    pricingEyebrow: "Price",
    pricingHeading: "A clear start at a fixed price.",
    featuresLabel: "Included",
    packages: [
      {
        name: "System check",
        description:
          "The base price covers one integration or one AWS account. Larger systems get a fixed price up front.",
        price: "from €1,600",
        priceNote: "plus VAT, depending on the size of the system",
        features: [
          "Jointly agreed focus areas",
          "Written report with recommendations",
          "60-minute call about the results",
          "If it turns into a project, I credit the amount",
          "Confidential, with an NDA if you like",
        ],
        cta: { label: "Book a free intro call", href: calUrl },
      },
    ],
    faqHeading: "Good to know.",
    faqs: [
      {
        question: "Do you need access to our systems?",
        answer:
          "That depends on the focus areas. We clarify in the intro call what exactly I need.",
      },
      {
        question: "Will you sign an NDA?",
        answer: "Yes, even before the intro call if you like.",
      },
      {
        question: "Do you also implement the recommendations?",
        answer:
          "Happily, but it's not required. You can also tackle the recommendations yourself or with your team.",
      },
      {
        question: "What if everything is fine?",
        answer:
          "Then that's exactly what the report says, and you have it in black and white. That's a result too.",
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
      path: "/leistungen/system-check",
      image: "leistungen-system-check",
      lang,
    }),
    serviceJsonLd({
      name: lang === "de" ? "System-Check" : "System check",
      description: text[lang].description,
      path: "/leistungen/system-check",
      lang,
      faqs: text[lang].faqs,
    }),
  ];
};

// the traffic light of a finding
const levelColour = {
  high: "bg-red-400",
  medium: "bg-amber-300",
  ok: "bg-emerald-400",
} as const;

type Report = (typeof text)["de"]["report"];

// what the client gets: the structure of the report and a few sample
// findings, clearly marked as an example
function SampleReport({ report }: { report: Report }) {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Label>{report.eyebrow}</Label>
        <h2 className="mt-3 text-balance text-3xl font-bold leading-tight text-heading sm:text-4xl sm:leading-10">
          {report.heading}
        </h2>
        <p className="mt-3 text-lg text-ink-muted">{report.sub}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <Label>{report.structureLabel}</Label>
            <ol className="mt-4 space-y-3">
              {report.structure.map((item, i) => (
                <li key={item} className="flex gap-4 leading-relaxed">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/50 text-sm font-semibold text-accent-text">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Label>{report.findingsLabel}</Label>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {report.findings.map((finding) => (
                <li
                  key={finding.title}
                  className="rounded-2xl border border-line/10 bg-surface p-5"
                >
                  <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-ink-muted">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${levelColour[finding.level as keyof typeof levelColour]}`}
                    />
                    {finding.levelLabel}
                  </p>
                  <p className="mt-3 font-semibold text-heading">
                    {finding.title}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed">
                    <span className="font-semibold text-ink-bright">
                      {report.risk}:
                    </span>{" "}
                    {finding.risk}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed">
                    <span className="font-semibold text-ink-bright">
                      {report.advice}:
                    </span>{" "}
                    {finding.advice}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SystemCheck() {
  const lang = useLang();
  const t = text[lang];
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
        eyebrow={t.focus.eyebrow}
        heading={t.focus.heading}
        intro={t.focus.intro}
        items={t.focus.items}
      />

      <SampleReport report={t.report} />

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
