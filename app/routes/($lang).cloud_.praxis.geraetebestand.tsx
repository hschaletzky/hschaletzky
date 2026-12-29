import type { MetaFunction } from "react-router";
import ContactBox from "~/components/site/contactBox";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import { pageMeta } from "~/components/site/pageMeta";
import { primaryButton } from "~/components/site/buttons";
import { langFromParams, langLoader, localize, useLang } from "~/i18n";

// a practice example (case study) from the blu platform: three device
// systems merged into one inventory in Xurrent. Facts from hschaletzky-career
// (golden-record story, confirmed by Hannes 29.11.2026) and the integration's
// code (inventory number match, unique serial numbers, checked 30.11.2026);
// the end customer stays anonymous, internal names stay out

export const loader = langLoader;

const text = {
  de: {
    title:
      "Praxisbeispiel: Ein Gerätebestand statt drei Listen | Hannes Schaletzky",
    description:
      "Eine Stadtverwaltung pflegte ihre Geräte in drei Systemen. Eine Integration führt sie heute zu einem Bestand in Xurrent zusammen, ein Datensatz je Gerät, auch aus dem Kundennetz.",
    back: "Systemintegration",
    eyebrow: "Praxisbeispiel · blu Systems",
    h1: "Ein Gerätebestand",
    highlight: "statt drei Listen.",
    lead: "Eine Stadtverwaltung pflegte ihre Geräte in drei Systemen. Ich habe sie zu einem verlässlichen Bestand in Xurrent zusammengeführt.",
    facts: [
      {
        label: "Auftraggeber",
        value: "blu Systems GmbH, Xurrent-Partner für IT-Service-Management",
      },
      { label: "Für", value: "eine Stadtverwaltung" },
      { label: "Zeitraum", value: "10/2025 – 02/2026, seither Wartung" },
      {
        label: "Systeme",
        value: [
          "ACMP (Client-Management, MS SQL)",
          "MobiVisor (Geräteverwaltung)",
          "eigene Lagerverwaltung (PostgreSQL)",
          "Xurrent",
        ],
      },
      {
        label: "Meine Rolle",
        value: ["Konzept", "Entwicklung", "Betrieb", "als einziger Entwickler"],
      },
    ],
    diagram: {
      sources: [
        { name: "ACMP", note: "MS SQL · führend" },
        { name: "MobiVisor", note: "REST-API" },
        { name: "Lagerverwaltung", note: "PostgreSQL · abgelöst" },
      ],
      middle: { name: "Integration", note: "Abgleich über die Inventarnummer" },
      bridge: "Kundennetz über Mid-Server",
      target: { name: "Xurrent", note: "ein Datensatz je Gerät" },
      caption:
        "Die drei Systeme fließen in die Integration, die je Gerät einen Datensatz nach Xurrent schreibt. Rechner aus ACMP und Lagerverwaltung werden dabei über die Inventarnummer verbunden. Die beiden Datenbanken im Kundennetz liest sie über den Mid-Server.",
    },
    sections: [
      {
        heading: "Die Ausgangslage.",
        paragraphs: [
          "Die Stadtverwaltung führte ihre Geräte an drei Stellen. In der Lagerverwaltung wurden sie von Hand gepflegt. ACMP erkannte die Geräte automatisch, dort wurden die Daten per Skript ergänzt und teils von Hand nachgepflegt. MobiVisor kannte nur die technischen Daten der Handys und Tablets.",
          "Dasselbe Gerät stand also mehrfach und unterschiedlich in verschiedenen Systemen. Die Verwaltung hatte den Überblick über ihren Bestand verloren.",
        ],
      },
      {
        heading: "Warum das schwierig war.",
        paragraphs: [
          "Keines der drei Systeme war führend. Und zwei davon standen im Netz der Verwaltung und waren aus der Cloud nicht direkt erreichbar.",
        ],
      },
      {
        heading: "Die Lösung.",
        paragraphs: [
          "Ich habe eine Integration gebaut, die alle drei Quellen zu einem Bestand zusammenführt, einem sogenannten Golden Record. Rechner aus ACMP und Lagerverwaltung werden zu einem Datensatz je Gerät verbunden, über die Inventarnummer, die in ACMP beim Gerät hinterlegt ist. Handys und Tablets kommen aus MobiVisor dazu.",
          "Zwei der Systeme stehen im Netz der Verwaltung: ACMP mit einer MS-SQL-Datenbank und die eigene Lagerverwaltung mit einer PostgreSQL-Datenbank. Beide liest ein Mid-Server. Das ist ein kleiner Server im Kundennetz, der nur von innen nach außen kommuniziert und die Daten sicher an die Cloud weitergibt. Von außen muss nichts geöffnet werden. Am Ende steht pro Gerät genau ein Datensatz in Xurrent.",
        ],
        notes: [
          {
            label: "Welche Quelle gewinnt?",
            text: "Wenn sich Angaben widersprechen, gilt ACMP. Es erkennt die Rechner selbst im Netz. Die Lagerverwaltung lebte von Handeinträgen. Aus ihr kommt nur, was ACMP nicht wissen kann: wem ein Gerät gehört.",
          },
          {
            label: "Lieber eine Lücke als ein Fehler",
            text: "Rechner und Lagerdatensatz werden nur über eine exakte Inventarnummer verbunden. Eine Zuordnung über Ähnlichkeiten haben wir bewusst nicht produktiv genommen. Und taucht eine Seriennummer doppelt auf, bleibt das Feld leer und der Fall wird gemeldet. Sonst würden zwei Geräte stillschweigend zu einem.",
          },
        ],
      },
    ],
    resultHeading: "Das Ergebnis.",
    results: [
      "Die Integration läuft produktiv. Die Verwaltung arbeitet mit Xurrent als einziger Quelle für ihre Geräte.",
      "Gepflegt wird nur noch dort. Die eigene Lagerverwaltung ist abgelöst, das Ergänzungsskript für ACMP wird nicht mehr gebraucht.",
      "Die Integration wird weiter gewartet und an neue Wünsche angepasst.",
    ],
    fitEyebrow: "Passt zu Ihnen, wenn …",
    fit: "… Ihre Geräte- oder Stammdaten in mehreren Systemen liegen und niemand mehr weiß, welche Angabe stimmt.",
    cta: "Über Ihr Projekt sprechen",
    more: "Mehr zur Systemintegration",
  },
  en: {
    title:
      "Case study: One device inventory instead of three lists | Hannes Schaletzky",
    description:
      "A city administration kept its devices in three systems. An integration now merges them into one inventory in Xurrent, one record per device, including data from the customer network.",
    back: "System integration",
    eyebrow: "Case study · blu Systems",
    h1: "One device inventory",
    highlight: "instead of three lists.",
    lead: "A city administration kept its devices in three systems. I merged them into one reliable inventory in Xurrent.",
    facts: [
      {
        label: "Client",
        value: "blu Systems GmbH, Xurrent partner for IT service management",
      },
      { label: "For", value: "a city administration" },
      { label: "Period", value: "10/2025 – 02/2026, maintained since" },
      {
        label: "Systems",
        value: [
          "ACMP (client management, MS SQL)",
          "MobiVisor (device management)",
          "in-house stock management (PostgreSQL)",
          "Xurrent",
        ],
      },
      {
        label: "My role",
        value: ["concept", "development", "operation", "as the only developer"],
      },
    ],
    diagram: {
      sources: [
        { name: "ACMP", note: "MS SQL · leading" },
        { name: "MobiVisor", note: "REST API" },
        { name: "Stock management", note: "PostgreSQL · replaced" },
      ],
      middle: { name: "Integration", note: "matched by inventory number" },
      bridge: "on-prem via mid server",
      target: { name: "Xurrent", note: "one record per device" },
      caption:
        "The three systems feed the integration, which writes one record per device to Xurrent. Computers from ACMP and the stock management are linked by their inventory number. It reads the two databases inside the customer network through the mid server.",
    },
    sections: [
      {
        heading: "The starting point.",
        paragraphs: [
          "The city administration kept its devices in three places. In the stock management system they were maintained by hand. ACMP detected the devices automatically; there the data was enriched by a script and partly maintained by hand. MobiVisor only knew the technical data of the phones and tablets.",
          "So the same device appeared several times, and differently, in different systems. The administration had lost track of its inventory.",
        ],
      },
      {
        heading: "Why it was hard.",
        paragraphs: [
          "None of the three systems was the leading one. And two of them sat inside the administration's network, out of direct reach from the cloud.",
        ],
      },
      {
        heading: "The solution.",
        paragraphs: [
          "I built an integration that merges all three sources into one inventory, a so-called golden record. Computers from ACMP and the stock management are linked into one record per device, by the inventory number stored with the device in ACMP. Phones and tablets come in from MobiVisor.",
          "Two of the systems sit inside the administration's network: ACMP with an MS SQL database and the in-house stock management with a PostgreSQL database. A mid server reads both. It is a small server inside the customer network that only talks from the inside out and passes the data securely to the cloud. Nothing has to be opened from the outside. In the end there is exactly one record per device in Xurrent.",
        ],
        notes: [
          {
            label: "Which source wins?",
            text: "When entries contradict each other, ACMP wins. It detects the computers on the network by itself. The stock management lived on manual entries. It only adds what ACMP cannot know: who a device belongs to.",
          },
          {
            label: "Better a gap than an error",
            text: "A computer and its stock record are only linked by an exact inventory number. We deliberately did not take a match by similarity into production. And if a serial number shows up twice, the field stays empty and the case is reported. Otherwise two devices would silently become one.",
          },
        ],
      },
    ],
    resultHeading: "The result.",
    results: [
      "The integration runs in production. The administration uses Xurrent as the single source for its devices.",
      "Devices are maintained only there. The in-house stock management has been replaced, and the enrichment script for ACMP is no longer needed.",
      "The integration is still maintained and adapted to new requests.",
    ],
    fitEyebrow: "A fit for you if …",
    fit: "… your device or master data sits in several systems and nobody knows anymore which entry is right.",
    cta: "Talk about your project",
    more: "More on system integration",
  },
};

export const meta: MetaFunction = ({ params }) => {
  const lang = langFromParams(params);
  return pageMeta({
    title: text[lang].title,
    description: text[lang].description,
    path: "/cloud/praxis/geraetebestand",
    lang,
  });
};

export default function CaseStudyDevices() {
  const lang = useLang();
  const t = text[lang];
  const d = t.diagram;
  const box =
    "rounded-2xl border border-line/10 bg-surface px-4 py-3 text-center";

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <article className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
          <a
            href={localize("/cloud/systemintegration", lang)}
            className="group inline-flex items-center gap-2 font-semibold text-accent-text hover:text-accent-text-hover"
          >
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover:-translate-x-1"
            >
              ←
            </span>
            {t.back}
          </a>

          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
            {t.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-light leading-tight text-heading sm:text-5xl sm:leading-[1.1]">
            {t.h1}
            {/* own line, balanced: no single word alone at the end */}
            <span className="block text-balance font-semibold text-accent-text">
              {t.highlight}
            </span>
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed">{t.lead}</p>

          {/* at a glance: rows with lines, like the facts on /about */}
          <dl className="mt-10 border-t border-line/10">
            {t.facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 border-b border-line/10 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="text-sm text-ink-muted">{fact.label}</dt>
                <dd className="font-semibold text-heading">
                  {/* lists one per line, so they compare at a glance */}
                  {Array.isArray(fact.value)
                    ? fact.value.map((v) => (
                        <span key={v} className="block">
                          {v}
                        </span>
                      ))
                    : fact.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* the flow: three sources, the integration, one record in Xurrent.
              Plain boxes in the theme colours, stacked on phones */}
          <figure className="mt-12">
            {/* like the graphic in the CV: three systems, an arrow from each to
                the integration, one arrow on to Xurrent. Drawn in the theme
                colours, so it works by night and by day */}
            <svg
              viewBox="0 0 664 200"
              role="img"
              aria-label={d.caption}
              className="hidden w-full md:block"
            >
              <defs>
                <marker
                  id="flow-arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M0 0 L10 5 L0 10z" className="fill-ink-muted" />
                </marker>
              </defs>
              {d.sources.map((source, i) => {
                const y = i * 74;
                return (
                  <g key={source.name}>
                    <rect
                      x="1"
                      y={y + 1}
                      width="198"
                      height="50"
                      rx="10"
                      className="fill-surface stroke-line/20"
                    />
                    <text
                      x="100"
                      y={y + 22}
                      textAnchor="middle"
                      className="fill-heading text-[15px] font-semibold"
                    >
                      {source.name}
                    </text>
                    <text
                      x="100"
                      y={y + 40}
                      textAnchor="middle"
                      className="fill-ink-muted text-[12px]"
                    >
                      {source.note}
                    </text>
                  </g>
                );
              })}
              {/* the three arrows into the integration */}
              {[
                "M208 30 L262 80",
                "M208 100 L262 100",
                "M208 170 L262 120",
              ].map((path) => (
                <path
                  key={path}
                  d={path}
                  markerEnd="url(#flow-arrow)"
                  className="fill-none stroke-ink-muted"
                  strokeWidth="1.5"
                />
              ))}
              <rect
                x="270"
                y="58"
                width="200"
                height="84"
                rx="12"
                className="fill-surface stroke-accent"
                strokeWidth="2.5"
              />
              <text
                x="370"
                y="88"
                textAnchor="middle"
                className="fill-heading text-[15px] font-semibold"
              >
                {d.middle.name}
              </text>
              <text
                x="370"
                y="108"
                textAnchor="middle"
                className="fill-ink-muted text-[12px]"
              >
                {d.middle.note}
              </text>
              <text
                x="370"
                y="126"
                textAnchor="middle"
                className="fill-ink-muted text-[12px]"
              >
                {d.bridge}
              </text>
              <path
                d="M476 100 L518 100"
                markerEnd="url(#flow-arrow)"
                className="fill-none stroke-ink-muted"
                strokeWidth="1.5"
              />
              <rect
                x="526"
                y="58"
                width="137"
                height="84"
                rx="12"
                className="fill-surface stroke-line/20"
              />
              <text
                x="594.5"
                y="94"
                textAnchor="middle"
                className="fill-heading text-[15px] font-semibold"
              >
                {d.target.name}
              </text>
              <text
                x="594.5"
                y="114"
                textAnchor="middle"
                className="fill-ink-muted text-[12px]"
              >
                {d.target.note}
              </text>
            </svg>

            {/* phones: the same flow stacked, arrows downwards */}
            <div className="grid gap-3 md:hidden">
              {d.sources.map((source) => (
                <div key={source.name} className={box}>
                  <p className="font-semibold text-heading">{source.name}</p>
                  <p className="text-sm text-ink-muted">{source.note}</p>
                </div>
              ))}
              <span
                aria-hidden="true"
                className="text-center text-2xl leading-none text-ink-muted"
              >
                ↓
              </span>
              <div className={`${box} border-2 border-accent`}>
                <p className="font-semibold text-heading">{d.middle.name}</p>
                <p className="text-sm text-ink-muted">{d.middle.note}</p>
                <p className="text-sm text-ink-muted">{d.bridge}</p>
              </div>
              <span
                aria-hidden="true"
                className="text-center text-2xl leading-none text-ink-muted"
              >
                ↓
              </span>
              <div className={box}>
                <p className="font-semibold text-heading">{d.target.name}</p>
                <p className="text-sm text-ink-muted">{d.target.note}</p>
              </div>
            </div>
            <figcaption className="mt-4 text-sm text-ink-muted">
              {d.caption}
            </figcaption>
          </figure>

          {t.sections.map((section) => (
            <section key={section.heading} className="mt-14">
              <h2 className="text-2xl font-bold text-heading sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 20)}
                  className="mt-4 text-pretty text-lg leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {/* the deliberate decisions, each with a line */}
              {"notes" in section &&
                section.notes?.map((note) => (
                  <div
                    key={note.label}
                    className="mt-6 border-l-2 border-accent pl-5"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
                      {note.label}
                    </p>
                    <p className="mt-2 text-pretty leading-relaxed">
                      {note.text}
                    </p>
                  </div>
                ))}
            </section>
          ))}

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-heading sm:text-3xl">
              {t.resultHeading}
            </h2>
            <ul className="mt-6 space-y-4">
              {t.results.map((result) => (
                <li key={result.slice(0, 20)} className="flex gap-3 text-lg">
                  <span aria-hidden="true" className="text-accent-text">
                    ✓
                  </span>
                  <span className="text-pretty leading-relaxed">{result}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* who this is for, and the way on */}
          <div className="mt-16 rounded-2xl border border-accent/40 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
              {t.fitEyebrow}
            </p>
            <p className="mt-3 text-pretty text-xl font-semibold text-heading">
              {t.fit}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={localize("/contact", lang)} className={primaryButton}>
                {t.cta}
              </a>
              <a
                href={localize("/cloud/systemintegration", lang)}
                className="group font-semibold text-accent-text hover:text-accent-text-hover"
              >
                {t.more}{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </article>
        <ContactBox />
      </main>
      <Footer />
    </div>
  );
}
