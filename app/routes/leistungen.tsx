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

// an entry with href links to its own page
type Area = {
  title: string;
  items: { title: string; text: string; href?: string }[];
};

const text = {
  de: {
    title: "Leistungen für Cloud & Integrationen | Hannes Schaletzky",
    description:
      "Freiberuflicher Software Engineer aus Berlin: Integrationen für ITSM, MDM und Microsoft mit Node.js/TypeScript und AWS. Remote oder vor Ort im DACH-Raum.",
    hero: {
      title: "Von der Planung bis zum Betrieb.",
      cta: "Über Ihr Projekt sprechen",
      text: "Freiberuflicher Software Engineer aus Berlin. Remote oder vor Ort im DACH-Raum. Für Software-Anbieter, IT-Teams und Start-ups.",
    },
    eyebrow: "Leistungen",
    services: [
      {
        title: "Consulting",
        items: [
          {
            title: "System-Check",
            text: "Ich schaue mir Ihr System, Ihre Infrastruktur oder Ihre Pläne an und zeige Ihnen, wo Sie stehen und was die sinnvollen nächsten Schritte sind.",
            href: "/leistungen/system-check",
          },
          {
            title: "Beratung auf Abruf",
            text: "Sie haben Fragen zu Architektur, Cloud oder Tools? Ich bin Ihr Ansprechpartner, wenn Sie Unterstützung brauchen, ohne gleich ein Projekt daraus zu machen.",
          },
        ],
      },
      {
        title: "Engineering",
        items: [
          {
            title: "Systemintegration",
            text: "Ich verbinde Ihre Systeme und Tools, etwa ITSM, MDM oder Identity, damit Daten automatisch dort ankommen, wo sie gebraucht werden.",
            href: "/leistungen/systemintegration",
          },
          {
            title: "Cloud & On-Prem verbinden",
            text: "Ich verbinde Cloud-Dienste sicher mit Systemen im eigenen Rechenzentrum oder bei Ihren Kunden, auch über Netzwerkgrenzen hinweg.",
          },
          {
            title: "Migration nach AWS",
            text: "Ich ziehe Ihre Anwendung nach AWS um, geplant und Schritt für Schritt, damit Ihr Betrieb weiterläuft und Sie danach eine saubere Umgebung haben.",
            href: "/leistungen/aws-migration",
          },
          {
            title: "Abläufe automatisieren",
            text: "Aufgaben, die heute von Hand erledigt werden, laufen automatisch und nachvollziehbar, ob im Ticketsystem, in Microsoft 365 oder anderswo.",
          },
        ],
      },
      {
        title: "Betrieb",
        items: [
          {
            title: "Betrieb & Rufbereitschaft",
            text: "Ich betreue Ihr System, behalte es im Blick und kümmere mich bei Störungen, auf Wunsch auch nachts und am Wochenende.",
            href: "/leistungen/betrieb",
          },
          {
            title: "Übernahme bestehender Systeme",
            text: "Ich arbeite mich in Ihr bestehendes System ein und kümmere mich danach darum, auch wenn es jemand anderes gebaut hat.",
          },
        ],
      },
    ] as Area[],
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
      text: "Freelance software engineer from Berlin. Remote or on-site across Germany, Austria and Switzerland. For software vendors, IT teams and start-ups.",
    },
    eyebrow: "Services",
    services: [
      {
        title: "Consulting",
        items: [
          {
            title: "System check",
            text: "I look at your system, your infrastructure or your plans and show you where you stand and which next steps make sense.",
            href: "/leistungen/system-check",
          },
          {
            title: "Consulting on call",
            text: "Questions about architecture, cloud or tools? I'm there when you need support, without turning it into a project right away.",
          },
        ],
      },
      {
        title: "Engineering",
        items: [
          {
            title: "System integration",
            text: "I connect your systems and tools, such as ITSM, MDM or identity, so data arrives automatically where it's needed.",
            href: "/leistungen/systemintegration",
          },
          {
            title: "Connecting cloud & on-prem",
            text: "I connect cloud services securely with systems in your own data centre or at your customers, even across network boundaries.",
          },
          {
            title: "Migration to AWS",
            text: "I move your application to AWS, planned and step by step, so your business keeps running and you end up with a clean environment.",
            href: "/leistungen/aws-migration",
          },
          {
            title: "Automating workflows",
            text: "Tasks that are done by hand today run automatically and traceably, whether in your ticket system, in Microsoft 365 or elsewhere.",
          },
        ],
      },
      {
        title: "Operations",
        items: [
          {
            title: "Operations & on-call",
            text: "I look after your system, keep an eye on it and take care of incidents, also at night and on weekends if you need it.",
            href: "/leistungen/betrieb",
          },
          {
            title: "Taking over existing systems",
            text: "I get to know your existing system and look after it from then on, even if someone else built it.",
          },
        ],
      },
    ] as Area[],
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

        {/* services: area left, what it covers right; entries with a page of
            their own link there; the subpages jump back here */}
        <section id="leistungen" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
            <div className="divide-y divide-line/10 border-y border-line/10">
              {t.services.map((area) => (
                <div
                  key={area.title}
                  className="grid gap-6 py-10 md:grid-cols-[1fr_2fr] md:gap-12"
                >
                  <h2 className="text-2xl font-bold text-heading sm:text-3xl">
                    {area.title}
                  </h2>
                  <ul className="grid content-start gap-6">
                    {area.items.map((item) => {
                      const body = (
                        <>
                          <p className="text-lg font-semibold text-heading group-hover:text-accent-text-hover">
                            {item.title}{" "}
                            {item.href && (
                              <span
                                aria-hidden="true"
                                className="inline-block text-accent-text transition-transform group-hover:translate-x-1"
                              >
                                →
                              </span>
                            )}
                          </p>
                          <p className="mt-1 text-ink-muted">{item.text}</p>
                        </>
                      );
                      // the line is teal only where a page with more follows
                      return (
                        <li key={item.title}>
                          {item.href ? (
                            <a
                              href={localize(item.href, lang)}
                              className="group block border-l-2 border-accent pl-5"
                            >
                              {body}
                            </a>
                          ) : (
                            <div className="border-l-2 border-line/15 pl-5">
                              {body}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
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
