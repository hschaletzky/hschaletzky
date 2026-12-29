import type { MetaFunction } from "react-router";
import { primaryButton } from "~/components/site/buttons";
import ContactBox from "~/components/site/contactBox";
import FaqSection from "~/components/site/faqSection";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import { pageMeta, serviceJsonLd } from "~/components/site/pageMeta";
import StackSection from "~/components/site/stackSection";
import WaysOfWorking from "~/components/site/waysOfWorking";
import { langFromPath, localize, useLang } from "~/i18n";

// one service: what it is, what belongs to it; with href it has a page of its own
type Service = {
  title: string;
  text: string;
  includes: string[];
  href?: string;
};

const text = {
  de: {
    title: "Leistungen für Cloud & Integrationen | Hannes Schaletzky",
    description:
      "Freiberuflicher Software Engineer aus Berlin: Integrationen für ITSM, MDM und Microsoft mit Node.js/TypeScript und AWS. Remote oder vor Ort im DACH-Raum.",
    hero: {
      title: "Von der Planung bis zum Betrieb.",
      cta: "Über Ihr Projekt sprechen",
      text: "Fünf Leistungen rund um Cloud und Integrationen, für Software-Anbieter, IT-Teams und Start-ups. Remote oder vor Ort im DACH-Raum.",
    },
    eyebrow: "Leistungen",
    services: [
      {
        title: "Consulting",
        text: "Sie haben Fragen zu Architektur, Cloud oder Tools, ohne gleich ein Projekt daraus zu machen. Ich bin Ihr Ansprechpartner und begleite Ihr Team.",
        includes: [
          "Beratung auf Abruf",
          "Gemeinsame Code-Durchsichten",
          "Pair Programming mit Ihrem Team",
        ],
      },
      {
        title: "System-Check",
        text: "Ich schaue mir Ihr System, Ihre Infrastruktur oder Ihre Pläne an und zeige Ihnen, wo Sie stehen und was die sinnvollen nächsten Schritte sind.",
        includes: [
          "Architektur und Datenflüsse",
          "Sicherheit und Zugriffe",
          "Kosten und Betrieb",
        ],
        href: "/leistungen/system-check",
      },
      {
        title: "Systemintegration",
        text: "Ich verbinde Ihre Systeme und Tools, etwa ITSM, MDM oder Identity, damit Daten automatisch dort ankommen, wo sie gebraucht werden.",
        includes: [
          "Ticketsystem, Geräteverwaltung und Microsoft 365 verbinden",
          "Abläufe automatisieren, etwa On- und Offboarding",
          "Cloud und On-Prem verbinden, auch hinter der Firewall",
        ],
        href: "/leistungen/systemintegration",
      },
      {
        title: "Migration nach AWS",
        text: "Ich ziehe Ihre Anwendung nach AWS um, geplant und Schritt für Schritt, damit Ihr Betrieb weiterläuft und Sie danach eine saubere Umgebung haben.",
        includes: [
          "Infrastruktur als Code",
          "Staging vor Produktion",
          "Automatisierte Tests für Sicherheit und API",
        ],
        href: "/leistungen/aws-migration",
      },
      {
        title: "Betrieb & Rufbereitschaft",
        text: "Ich betreue Ihr System, behalte es im Blick und kümmere mich bei Störungen, auf Wunsch auch nachts und am Wochenende.",
        includes: [
          "Monitoring und Störungen beheben",
          "Bestehende Systeme übernehmen, auch wenn jemand anderes sie gebaut hat",
          "Rufbereitschaft auf Wunsch",
        ],
        href: "/leistungen/betrieb",
      },
    ] as Service[],
    faqHeading: "Gut zu wissen.",
    faqs: [
      {
        question: "Arbeiten Sie remote oder vor Ort?",
        answer:
          "Meist remote. Für den Start, Workshops oder wichtige Termine komme ich gern vorbei, in Berlin und im ganzen DACH-Raum.",
      },
      {
        question: "Arbeiten Sie mit unserem eigenen Team zusammen?",
        answer:
          "Ja, gern. Ich arbeite mich in Ihre Abläufe und Tools ein, entwickle gemeinsam mit Ihrem Team und übergebe so, dass es ohne mich weiterarbeiten kann.",
      },
      {
        question: "Unterschreiben Sie eine Vertraulichkeitsvereinbarung?",
        answer:
          "Ja. Wenn Sie mir vor dem ersten Gespräch Details zu Ihren Systemen zeigen möchten, unterschreibe ich vorab gern ein NDA.",
      },
      {
        question: "Wie schnell können Sie starten?",
        answer:
          "Das hängt von meiner aktuellen Auslastung ab. Im Erstgespräch sage ich Ihnen ehrlich, ab wann ich Zeit habe.",
      },
    ],
  },
  en: {
    title: "Cloud & integration services | Hannes Schaletzky",
    description:
      "Freelance software engineer from Berlin: integrations for ITSM, MDM and Microsoft with Node.js/TypeScript and AWS. Remote or on-site in the DACH region.",
    hero: {
      title: "From planning to operations.",
      cta: "Talk about your project",
      text: "Five services around cloud and integrations, for software vendors, IT teams and start-ups. Remote or on-site across Germany, Austria and Switzerland.",
    },
    eyebrow: "Services",
    services: [
      {
        title: "Consulting",
        text: "You have questions about architecture, cloud or tools, without turning them into a project right away. I'm your point of contact and work alongside your team.",
        includes: [
          "Advice on demand",
          "Joint code reviews",
          "Pair programming with your team",
        ],
      },
      {
        title: "System check",
        text: "I look at your system, your infrastructure or your plans and show you where you stand and which next steps make sense.",
        includes: [
          "Architecture and data flows",
          "Security and access",
          "Costs and operations",
        ],
        href: "/leistungen/system-check",
      },
      {
        title: "System integration",
        text: "I connect your systems and tools, such as ITSM, MDM or identity, so data arrives automatically where it's needed.",
        includes: [
          "Connecting ticketing, device management and Microsoft 365",
          "Automating workflows such as on- and offboarding",
          "Connecting cloud and on-prem, even behind the firewall",
        ],
        href: "/leistungen/systemintegration",
      },
      {
        title: "Migration to AWS",
        text: "I move your application to AWS, planned and step by step, so your business keeps running and you end up with a clean environment.",
        includes: [
          "Infrastructure as code",
          "Staging ahead of production",
          "Automated tests for security and the API",
        ],
        href: "/leistungen/aws-migration",
      },
      {
        title: "Operations & on-call",
        text: "I look after your system, keep an eye on it and take care of incidents, also at night and on weekends if you need it.",
        includes: [
          "Monitoring and fixing incidents",
          "Taking over existing systems, even if someone else built them",
          "On-call support if you need it",
        ],
        href: "/leistungen/betrieb",
      },
    ] as Service[],
    faqHeading: "Good to know.",
    faqs: [
      {
        question: "Do you work remotely or on-site?",
        answer:
          "Mostly remotely. For the start, workshops or important meetings I'm happy to come by, in Berlin and across Germany, Austria and Switzerland.",
      },
      {
        question: "Do you work together with our own team?",
        answer:
          "Yes, happily. I get to know your processes and tools, build together with your team and hand over so it can carry on without me.",
      },
      {
        question: "Will you sign a non-disclosure agreement?",
        answer:
          "Yes. If you'd like to show me details of your systems before our first call, I'm happy to sign an NDA beforehand.",
      },
      {
        question: "How soon can you start?",
        answer:
          "That depends on my current workload. In the intro call I'll tell you honestly when I have time.",
      },
    ],
  },
};

export const meta: MetaFunction = ({ location }) => {
  const lang = langFromPath(location.pathname);
  return [
    ...pageMeta({
      title: text[lang].title,
      description: text[lang].description,
      path: "/leistungen",
      image: "leistungen",
      lang,
    }),
    serviceJsonLd({
      name: lang === "de" ? "Cloud & Integrationen" : "Cloud & Integrations",
      description: text[lang].description,
      path: "/leistungen",
      lang,
      faqs: text[lang].faqs,
    }),
  ];
};

export default function Cloud() {
  const lang = useLang();
  const t = text[lang];

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* the overview of all services: a short head, the list, how we work
            together, stack and questions; the start page does the convincing */}
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
            {t.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-heading text-balance sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">
            {t.hero.text}
          </p>
          <a
            href={localize("/kontakt", lang)}
            className={`mt-8 inline-block ${primaryButton}`}
          >
            {t.hero.cta}
          </a>
        </section>

        {/* the five services: name left, what it is and what belongs to it
            right; a service with a page of its own links there */}
        <section id="leistungen" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
            <ul className="divide-y divide-line/10 border-y border-line/10">
              {t.services.map((service) => (
                <li
                  key={service.title}
                  className="grid gap-4 py-10 md:grid-cols-[1fr_2fr] md:gap-12"
                >
                  <h2 className="text-2xl font-bold text-heading sm:text-3xl">
                    {service.href ? (
                      <a
                        href={localize(service.href, lang)}
                        className="group hover:text-accent-text-hover"
                      >
                        {/* the last word and the arrow never break apart */}
                        {service.title.split(" ").slice(0, -1).join(" ")}{" "}
                        <span className="whitespace-nowrap">
                          {service.title.split(" ").at(-1)}
                          {"\u00a0"}
                          <span
                            aria-hidden="true"
                            className="inline-block text-accent-text transition-transform group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </span>
                      </a>
                    ) : (
                      service.title
                    )}
                  </h2>
                  <div>
                    <p className="text-lg leading-relaxed">{service.text}</p>
                    <ul className="mt-4 grid gap-2 text-ink-muted">
                      {service.includes.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <WaysOfWorking className="bg-band" />
        <StackSection className="bg-page" />
        <FaqSection className="bg-band" heading={t.faqHeading} faqs={t.faqs} />
        <ContactBox />
      </main>

      <Footer />
    </div>
  );
}
