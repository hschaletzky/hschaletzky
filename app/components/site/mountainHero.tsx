import { primaryButton } from "~/components/site/buttons";
import { phone } from "~/components/site/siteNav";

// the hero of the start page and the service pages: the pain as a question
// (one weight, at most two lines), a short text with proof, the booking
// button and the phone number, the photo, and the mountains closing it at the
// bottom. On the start page it fills the first screen.
export default function MountainHero({
  heading,
  intro,
  cta,
  fullScreen = false,
}: {
  heading: string;
  intro: string;
  cta: { label: string; href: string };
  fullScreen?: boolean;
}) {
  return (
    <section
      className={`relative -mb-px flex flex-col justify-center overflow-hidden ${fullScreen ? "min-h-[calc(100svh-77px)] md:min-h-[calc(100svh-69px)]" : ""}`}
    >
      <div
        className={`relative mx-auto flex w-full max-w-6xl flex-col-reverse items-start gap-7 px-4 sm:px-6 md:flex-row md:items-center md:gap-16 ${fullScreen ? "pb-40 pt-8 md:pb-[220px] md:pt-12" : "pb-36 pt-10 md:pb-[190px] md:pt-20"}`}
      >
        <div className="min-w-0 flex-1">
          <h1 className="max-w-[17em] text-balance text-[36px] font-semibold leading-[1.15] tracking-[-0.01em] text-heading sm:text-5xl sm:leading-[1.15]">
            {heading}
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            {intro}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={cta.href}
              className={`${primaryButton} inline-flex min-h-13 w-full items-center justify-center sm:w-auto`}
            >
              {cta.label}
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
  );
}
