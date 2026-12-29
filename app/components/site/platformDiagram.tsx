import type { ReactNode } from "react";
import { DiagramSvg, diagrams } from "~/components/site/architecture";
import { useLang } from "~/i18n";

// the blu platform: the wide diagram on larger screens, a short vertical
// version on phones (the wide one would need side scrolling there)

const flow = {
  de: {
    xurrent: ["Xurrent", "Ticket beim Kunden"],
    starts: "startet",
    platformFrame: "Plattform, Hetzner und AWS Frankfurt",
    integration: ["Integration", "ein Docker-Task je Lauf, Secrets je Mandant"],
    cloudFrame: "Microsoft Cloud",
    cloud: ["Entra ID", "Exchange Online"],
    netFrame: "Kundennetz",
    net: ["Mid-Server", "AD, Datenbanken, nur ausgehendes HTTPS"],
    back: "Das Ergebnis geht zurück ins Ticket.",
  },
  en: {
    xurrent: ["Xurrent", "ticket at the customer"],
    starts: "starts",
    platformFrame: "Platform, Hetzner and AWS Frankfurt",
    integration: ["Integration", "one Docker task per run, secrets per tenant"],
    cloudFrame: "Microsoft cloud",
    cloud: ["Entra ID", "Exchange Online"],
    netFrame: "Customer network",
    net: ["Mid server", "AD, databases, outbound HTTPS only"],
    back: "The result goes back to the ticket.",
  },
};

// a box of the phone version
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

export default function PlatformDiagram() {
  const lang = useLang();
  const f = flow[lang];

  return (
    <>
      <div className="mt-9 hidden overflow-x-auto rounded-3xl border border-line/10 bg-surface p-6 md:block">
        <DiagramSvg diagram={diagrams.platform} lang={lang} />
      </div>
      <div className="mt-8 rounded-[20px] border border-line/10 bg-surface p-4 md:hidden">
        <FlowBox lines={f.xurrent} />
        <FlowArrow label={f.starts} />
        <FlowFrame label={f.platformFrame}>
          <FlowBox lines={f.integration} highlight />
        </FlowFrame>
        <FlowArrow />
        <div className="grid grid-cols-2 gap-2">
          <FlowFrame label={f.cloudFrame}>
            <FlowBox lines={f.cloud} />
          </FlowFrame>
          <FlowFrame label={f.netFrame}>
            <FlowBox lines={f.net} highlight />
          </FlowFrame>
        </div>
        <p className="mt-3 text-center text-[13px] text-ink-muted">{f.back}</p>
      </div>
    </>
  );
}

// the tilde AWS environment: the approved wide diagram on larger screens, a
// short vertical version on phones (only terms cleared for public text)
const vorsorgeFlow = {
  de: {
    users: ["Nutzer", "im Browser"],
    awsFrame: "AWS Frankfurt, komplett mit OpenTofu",
    lb: ["Load Balancer", "HTTPS"],
    app: ["Next.js-App", "ECS Fargate, wächst mit der Last"],
    db: ["PostgreSQL", "RDS, verschlüsselt"],
    pipeline: ["GitHub Actions", "Build, Tests, Deploy"],
    back: "Jede Änderung geht erst auf Staging, dann live.",
  },
  en: {
    users: ["Users", "in the browser"],
    awsFrame: "AWS Frankfurt, fully in OpenTofu",
    lb: ["Load balancer", "HTTPS"],
    app: ["Next.js app", "ECS Fargate, scales with load"],
    db: ["PostgreSQL", "RDS, encrypted"],
    pipeline: ["GitHub Actions", "build, tests, deploy"],
    back: "Every change goes to staging first, then live.",
  },
};

export function VorsorgeDiagram() {
  const lang = useLang();
  const f = vorsorgeFlow[lang];

  return (
    <>
      <div className="mt-9 hidden overflow-x-auto rounded-3xl border border-line/10 bg-surface p-6 md:block">
        <DiagramSvg diagram={diagrams.vorsorge} lang={lang} />
      </div>
      <div className="mt-8 rounded-[20px] border border-line/10 bg-surface p-4 md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <FlowBox lines={f.users} />
          <FlowBox lines={f.pipeline} />
        </div>
        <FlowArrow />
        <FlowFrame label={f.awsFrame}>
          <FlowBox lines={f.lb} />
          <FlowArrow />
          <FlowBox lines={f.app} highlight />
          <FlowArrow />
          <FlowBox lines={f.db} />
        </FlowFrame>
        <p className="mt-3 text-center text-[13px] text-ink-muted">{f.back}</p>
      </div>
    </>
  );
}
