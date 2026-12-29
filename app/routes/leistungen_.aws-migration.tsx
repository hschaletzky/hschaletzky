import type { MetaFunction } from "react-router";
import { calUrl } from "~/components/site/siteNav";
import { useContactLinks } from "~/components/site/contactTopic";
import { pageMeta, serviceJsonLd } from "~/components/site/pageMeta";
import { VorsorgeDiagram } from "~/components/site/platformDiagram";
import PricingSection from "~/components/site/pricingSection";
import ReferenceProject from "~/components/site/referenceProject";
import ServicePage, {
  Situations,
  SystemCards,
} from "~/components/site/servicePage";
import { langFromPath, localize, useLang } from "~/i18n";

// service page for moving to AWS, after the template of the start page: the
// pain as a question, situations, possible building blocks, the tilde project
// with before, action and result, price, FAQ (no process: the fixed price
// before the start is in the price card)
const text = {
  de: {
    title: "Migration nach AWS: von Vercel & On-Prem | Hannes Schaletzky",
    description:
      "Ich ziehe Ihre Anwendung von Vercel, Heroku, einem eigenen Server oder On-Prem nach AWS um, mit Terraform/OpenTofu. Festpreis nach kostenlosem Erstgespräch.",
    hero: {
      heading: "Wächst Ihre Anwendung über Ihr Hosting hinaus?",
      intro:
        "Dann ziehe ich sie in eine eigene AWS-Umgebung um, mit Testumgebung vor dem Livegang und so geplant, dass Ihre Nutzer wenig davon merken.",
      cta: "Kostenloses Erstgespräch buchen",
    },
    situations: {
      eyebrow: "Typische Lagen",
      heading: "Kommt Ihnen das bekannt vor?",
      items: [
        "Die App liegt bei Vercel, die Datenbank woanders, und bald kommt der nächste Dienst dazu.",
        "Jede Änderung geht direkt live, getestet wird von Hand.",
        "Unser Server läuft seit Jahren, aber keiner traut sich mehr ran.",
        "Ein Großkunde fragt, wo unsere Daten liegen und wer Zugriff darauf hat.",
      ],
    },
    blocks: {
      eyebrow: "Mögliche Bausteine",
      heading: "Was dazugehören kann.",
      intro: "Was genau dazugehört, legen wir gemeinsam im Erstgespräch fest.",
      items: [
        {
          title: "Netzwerk",
          products: ["VPC", "Subnetze", "NAT Gateway"],
          text: "Öffentliche und private Bereiche sind getrennt. App und Datenbank sind von außen nicht direkt erreichbar.",
        },
        {
          title: "Eingang",
          products: ["Load Balancer", "ACM"],
          text: "HTTPS mit eigenem Zertifikat. Der Load Balancer verteilt die Anfragen auf die App.",
        },
        {
          title: "Anwendung",
          products: ["ECS Fargate", "ECR", "Auto-Scaling"],
          text: "Ihre App läuft in Containern und wächst mit der Last. Externe Dienste wie Zahlung oder E-Mail bleiben angebunden.",
        },
        {
          title: "Datenbank",
          products: ["RDS PostgreSQL", "Multi-AZ", "KMS"],
          text: "Verschlüsselt und in zwei Rechenzentren. Ihre Daten ziehen geprobt um, Migrationen laufen vor jedem Deploy.",
        },
        {
          title: "Zugriffe",
          products: ["Secrets Manager", "IAM-Rollen"],
          text: "Passwörter und Schlüssel liegen nicht im Code, und jeder hat nur die Rechte, die er braucht.",
        },
        {
          title: "Auslieferung",
          products: ["GitHub Actions", "OIDC", "Staging"],
          text: "Build, Migration und Deploy laufen automatisch, erst auf Staging, dann live, ohne gespeicherte Schlüssel.",
        },
        {
          title: "Infrastruktur",
          products: ["OpenTofu", "S3-State"],
          text: "Die ganze Umgebung als Infrastructure as Code, nachvollziehbar und jederzeit wiederholbar.",
        },
        {
          title: "Betrieb",
          products: ["CloudWatch", "EventBridge", "Lambda"],
          text: "Die Logs aller Container liegen an einer Stelle, wiederkehrende Aufgaben laufen zeitgesteuert.",
        },
      ],
    },
    reference: {
      eyebrow: "Referenzprojekt",
      heading: "Eine Vorsorge-Plattform in der eigenen AWS-Umgebung.",
      sub: "tilde ventures · umgesetzt und übergeben",
      labels: {
        before: "Vorher",
        did: "Was ich gemacht habe",
        after: "Was tilde davon hat",
      },
      before:
        "Die App lief bei Vercel, Datenbank und Anmeldung bei Supabase. Es gab keine Testumgebung: Änderungen gingen direkt live, die Entwicklerin testete viel von Hand. Für die geplante Dokumentenverarbeitung sollte keine weitere Insellösung dazukommen.",
      bullets: [
        "Eigene AWS-Umgebung aus einem Prototyp verfeinert und umgesetzt, mit OpenTofu",
        "Datenbank von Supabase nach RDS umgezogen",
        "Pipeline mit Staging vor Produktion",
        "148 eigene automatisierte Tests für Sicherheit, API und Datenbank",
        "Entwicklerin begleitet, mit Code-Durchsichten und Pair Programming",
      ],
      results: [
        {
          label: "Plattform",
          value: "1",
          valueLabel: "Plattform statt zwei Anbietern",
          text: "Alles in einer eigenen AWS-Umgebung.",
        },
        {
          label: "Risiko",
          value: "3",
          valueLabel: "getrennte Umgebungen",
          text: "Jede Änderung geht erst auf Staging und nach Freigabe live.",
        },
        {
          label: "Team",
          value: "2.000+",
          valueLabel: "Tests",
          text: "Auf meiner Testinfrastruktur hat das Team die Suite selbst von 536 ausgebaut.",
        },
      ],
    },
    pricingEyebrow: "Preis",
    pricingHeading: "Fester Preis nach dem kostenlosen Erstgespräch.",
    featuresLabel: "Enthalten",
    packages: [
      {
        name: "Migration nach AWS",
        description:
          "Im Erstgespräch klären wir, woher Sie kommen und was dazugehören soll. Danach bekommen Sie einen festen Preis, bevor es losgeht.",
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
        question: "Gibt es eine Ausfallzeit?",
        answer:
          "Meist kaum: Auf Wunsch läuft die neue Umgebung zuerst parallel, umgeschaltet wird zu einem abgestimmten Zeitpunkt. Ob es ganz ohne Unterbrechung geht, hängt vor allem von der Datenbank ab. Das klären wir im Erstgespräch.",
      },
      {
        question: "Was kostet AWS danach im Monat?",
        answer:
          "Das hängt von Last und Diensten ab. Vor dem Umzug schätze ich die laufenden Kosten ab, damit Sie vorher wissen, womit Sie rechnen.",
      },
      {
        question: "Sind wir dann an AWS gebunden?",
        answer:
          "Ein Stück weit, wie bei jedem Anbieter. Weil die Umgebung als Code beschrieben und dokumentiert ist, wäre ein späterer Wechsel aber kein Neuanfang.",
      },
      {
        question: "Wer betreibt die Umgebung danach?",
        answer:
          "Entweder Ihr Team nach einer Übergabe mit Doku, oder ich übernehme den Betrieb, auf Wunsch mit Rufbereitschaft.",
      },
    ],
    more: "Alle Leistungen im Überblick",
  },
  en: {
    title: "Migration to AWS: from Vercel & on-prem | Hannes Schaletzky",
    description:
      "I move your application from Vercel, Heroku, your own server or on-prem to AWS, with Terraform/OpenTofu. Fixed price after a free intro call.",
    hero: {
      heading: "Is your application outgrowing its hosting?",
      intro:
        "Then I move it to your own AWS environment, with a test environment before anything goes live, and planned so your users barely notice.",
      cta: "Book a free intro call",
    },
    situations: {
      eyebrow: "Typical situations",
      heading: "Does this sound familiar?",
      items: [
        "The app is on Vercel, the database somewhere else, and the next service is coming soon.",
        "Every change goes straight live, testing is done by hand.",
        "Our server has been running for years, but nobody dares to touch it.",
        "A large customer asks where our data lives and who can access it.",
      ],
    },
    blocks: {
      eyebrow: "Possible building blocks",
      heading: "What can be part of it.",
      intro: "We decide together in the intro call what exactly is included.",
      items: [
        {
          title: "Network",
          products: ["VPC", "Subnets", "NAT gateway"],
          text: "Public and private areas are separate. App and database can't be reached directly from outside.",
        },
        {
          title: "Entry",
          products: ["Load balancer", "ACM"],
          text: "HTTPS with your own certificate. The load balancer spreads the requests across the app.",
        },
        {
          title: "Application",
          products: ["ECS Fargate", "ECR", "Auto scaling"],
          text: "Your app runs in containers and grows with the load. External services such as payment or email stay connected.",
        },
        {
          title: "Database",
          products: ["RDS PostgreSQL", "Multi-AZ", "KMS"],
          text: "Encrypted and in two data centres. The data move is rehearsed, migrations run before every deploy.",
        },
        {
          title: "Access",
          products: ["Secrets Manager", "IAM roles"],
          text: "Passwords and keys are not stored in the code, and everyone has only the access they need.",
        },
        {
          title: "Delivery",
          products: ["GitHub Actions", "OIDC", "Staging"],
          text: "Build, migration and deploy run automatically, first on staging, then live, without stored keys.",
        },
        {
          title: "Infrastructure",
          products: ["OpenTofu", "S3 state"],
          text: "The whole environment is defined as code, traceable and repeatable at any time.",
        },
        {
          title: "Operations",
          products: ["CloudWatch", "EventBridge", "Lambda"],
          text: "Logs of all containers in one place, recurring tasks run on a schedule.",
        },
      ],
    },
    reference: {
      eyebrow: "Reference project",
      heading: "A care directive platform in its own AWS environment.",
      sub: "tilde ventures · built and handed over",
      labels: {
        before: "Before",
        did: "What I did",
        after: "What tilde gets out of it",
      },
      before:
        "The app ran on Vercel, the database and login on Supabase. There was no test environment: changes went straight live and the developer tested a lot by hand. The planned document processing was not to become yet another separate service.",
      bullets: [
        "Refined and built a dedicated AWS environment from a prototype, with OpenTofu",
        "Moved the database from Supabase to RDS",
        "Pipeline with staging ahead of production",
        "148 automated tests of my own for security, API and database",
        "Supported the developer with code reviews and pair programming",
      ],
      results: [
        {
          label: "Platform",
          value: "1",
          valueLabel: "platform instead of two providers",
          text: "Everything in a single AWS environment of their own.",
        },
        {
          label: "Risk",
          value: "3",
          valueLabel: "separate environments",
          text: "Every change goes to staging first and live only after approval.",
        },
        {
          label: "Team",
          value: "2,000+",
          valueLabel: "tests",
          text: "On my test infrastructure, the team grew the suite from 536 on its own.",
        },
      ],
    },
    pricingEyebrow: "Price",
    pricingHeading: "A fixed price after the free intro call.",
    featuresLabel: "Included",
    packages: [
      {
        name: "Migration to AWS",
        description:
          "In the intro call we clarify where you're coming from and what should be included. After that you get a fixed price before anything starts.",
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
        question: "Will there be downtime?",
        answer:
          "Usually very little: if you like, the new environment runs in parallel first, and we switch over at an agreed time. Whether it works with no interruption at all depends mostly on the database. We clarify that in the intro call.",
      },
      {
        question: "What will AWS cost per month afterwards?",
        answer:
          "That depends on load and services. Before the move I estimate the running costs, so you know what to expect beforehand.",
      },
      {
        question: "Are we locked into AWS then?",
        answer:
          "To some extent, as with any provider. Because the environment is described as code and documented, a later move wouldn't mean starting from scratch.",
      },
      {
        question: "Who runs the environment afterwards?",
        answer:
          "Either your team after a handover with docs, or I take over operations, with on-call support if you need it.",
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
      path: "/leistungen/aws-migration",
      image: "leistungen-aws-migration",
      lang,
    }),
    serviceJsonLd({
      name: lang === "de" ? "Migration nach AWS" : "Migration to AWS",
      description: text[lang].description,
      path: "/leistungen/aws-migration",
      lang,
      faqs: text[lang].faqs,
    }),
  ];
};

export default function AwsMigration() {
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
        eyebrow={t.blocks.eyebrow}
        heading={t.blocks.heading}
        intro={t.blocks.intro}
        items={t.blocks.items}
      />

      <ReferenceProject
        eyebrow={ref.eyebrow}
        heading={ref.heading}
        sub={ref.sub}
        diagram={<VorsorgeDiagram />}
        labels={ref.labels}
        before={ref.before}
        bullets={ref.bullets}
        results={ref.results}
        quoteName="Dr. Katharina Eller"
        className=""
      />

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
