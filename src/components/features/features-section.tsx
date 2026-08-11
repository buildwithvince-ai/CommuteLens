import type { ReactNode } from "react";

const ICON_CLASS = "absolute top-1 left-1 size-5 text-accent";

function RouteIcon() {
  return (
    <svg className={ICON_CLASS} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M5 3a2 2 0 00-2 2v1.5a.5.5 0 001 0V5a1 1 0 011-1h1.5a.5.5 0 000-1H5zm8.5 0a.5.5 0 000 1H15a1 1 0 011 1v1.5a.5.5 0 001 0V5a2 2 0 00-2-2h-1.5zM3 13.5a.5.5 0 011 0V15a1 1 0 001 1h1.5a.5.5 0 010 1H5a2 2 0 01-2-2v-1.5zm14 0a.5.5 0 01-1 0V15a1 1 0 01-1 1h-1.5a.5.5 0 010 1H15a2 2 0 002-2v-1.5z"
        clipRule="evenodd"
      />
      <circle cx="10" cy="7" r="2" />
      <circle cx="10" cy="13" r="2" />
      <path d="M10 9v2" strokeWidth="1.5" stroke="currentColor" fill="none" />
    </svg>
  );
}

function CalculatorIcon() {
  return (
    <svg className={ICON_CLASS} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0h8v3H6V4zm0 5h2v2H6V9zm4 0h2v2h-2V9zm4 0h2v2h-2V9zm-8 4h2v2H6v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg className={ICON_CLASS} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M4 2a1 1 0 011 1v.5l1-.334 1 .334 1-.334 1 .334 1-.334 1 .334 1-.334 1 .334V3a1 1 0 012 0v14a1 1 0 01-1 1l-1-.334-1 .334-1-.334-1 .334-1-.334-1 .334-1-.334L5 18a1 1 0 01-1-1V3zm3 4a.5.5 0 000 1h6a.5.5 0 000-1H7zm0 3a.5.5 0 000 1h6a.5.5 0 000-1H7zm0 3a.5.5 0 000 1h4a.5.5 0 000-1H7z"
        clipRule="evenodd"
      />
    </svg>
  );
}

interface Feature {
  name: string;
  description: string;
  icon: () => ReactNode;
}

const features: Feature[] = [
  {
    name: "Enter your commute.",
    description:
      "Pick where you live, where the office is, and how often you go in. We match it to a transit route with fares and travel time.",
    icon: RouteIcon,
  },
  {
    name: "See the real numbers.",
    description:
      "Monthly transport cost, hours lost to travel, income after commute, and what your effective hourly rate actually looks like.",
    icon: CalculatorIcon,
  },
  {
    name: "Get your receipt.",
    description:
      "A printable breakdown of what the job really pays. Compare two offers side by side if you need to.",
    icon: ReceiptIcon,
  },
];

export function FeaturesSection() {
  return (
    <section className="overflow-hidden bg-ink py-20 sm:py-28 print:hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-lg">
              <h2 className="font-body text-sm font-semibold tracking-[0.12em] text-accent uppercase">
                How it works
              </h2>
              <p className="mt-2 font-headline text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em] text-paper">
                Your commute has a price tag.
                <br />
                We show it.
              </p>
              <p className="mt-5 text-base leading-[1.7] text-paper/70">
                Most job offers only show the salary. Commute Lens factors in the daily grind of
                getting there so you can compare offers on what you actually keep.
              </p>
              <dl className="mt-10 max-w-xl space-y-8 text-[0.92rem] leading-[1.7] text-paper/60 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-paper">
                      <feature.icon />
                      {feature.name}
                    </dt>{" "}
                    <dd className="inline">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          {/* Right column: stylized receipt preview */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="w-[320px] rounded-2xl bg-paper/5 p-6 ring-1 ring-paper/10 backdrop-blur-sm sm:w-[360px]">
              <ReceiptPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A static mini-receipt preview showing what the output looks like */
function ReceiptPreview() {
  return (
    <div className="font-mono text-[0.65rem] leading-[1.6] text-paper/80">
      <div className="text-center font-bold tracking-[0.16em] text-accent">COMMUTE LENS</div>
      <div className="mt-0.5 text-center text-[0.58rem] tracking-[0.12em] text-paper/50">
        JOB REALITY RECEIPT
      </div>
      <div className="my-3 border-t border-dashed border-paper/20" />
      <div className="font-semibold text-paper">Software Developer</div>
      <div className="text-paper/50">Acme Corp — BGC, Taguig</div>
      <div className="my-3 border-t border-dashed border-paper/20" />
      <div className="flex justify-between">
        <span>Gross Salary</span>
        <span className="tabular-nums">₱45,000</span>
      </div>
      <div className="flex justify-between">
        <span>Est. Take-Home</span>
        <span className="tabular-nums">₱40,200</span>
      </div>
      <div className="flex justify-between text-accent">
        <span>Monthly Transport</span>
        <span className="tabular-nums">−₱2,376</span>
      </div>
      <div className="my-3 border-t border-dashed border-paper/20" />
      <div className="flex justify-between font-bold text-paper">
        <span>Income After Commute</span>
        <span className="tabular-nums">₱37,824</span>
      </div>
      <div className="mt-3 text-center text-[0.58rem] text-paper/40">
        Know what the job really costs.
      </div>
    </div>
  );
}
