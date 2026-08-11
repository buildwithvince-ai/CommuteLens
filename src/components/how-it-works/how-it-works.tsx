"use client";

import { useEffect, useState } from "react";

/**
 * "How It Works" section — follows the product flow from AGENTS.md / README:
 *
 * Job offer → Origin + office → Transit option →
 * Deterministic impact engine → Job reality analysis →
 * Comparison / explanation / receipt
 *
 * Auto-advances through steps, highlighting the active one and dimming the rest.
 * Respects prefers-reduced-motion by showing all steps at full opacity.
 */

const steps: { number: string; title: string; description: string }[] = [
  {
    number: "01",
    title: "Job offer",
    description: "Enter salary, company, work arrangement, and how many days you go in.",
  },
  {
    number: "02",
    title: "Origin + office location",
    description: "Search where you live and pick the office. We resolve the commute corridor.",
  },
  {
    number: "03",
    title: "Transit option",
    description:
      "We match a route with fares, travel time, and transfers from available transit data.",
  },
  {
    number: "04",
    title: "Impact engine",
    description:
      "Deterministic calculations: monthly cost, monthly hours, income after commute, commute burden, effective hourly value.",
  },
  {
    number: "05",
    title: "Job reality analysis",
    description:
      "Every number is computed, not guessed. No AI decides your salary or fare. You see exactly where each value comes from.",
  },
  {
    number: "06",
    title: "Receipt / comparison",
    description:
      "Get a printable receipt of the real cost. Compare two jobs side by side using the same engine.",
  },
];

const STEP_DURATION_MS = 2800;

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Respect reduced motion preference
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-ink py-16 sm:py-24 print:hidden">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-[0.7rem] font-bold tracking-[0.16em] text-accent uppercase">
          How it works
        </p>
        <h2 className="mt-2 font-headline text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-paper">
          From job offer to real cost in six steps.
        </h2>

        <div className="mt-12 grid gap-0">
          {steps.map((step, i) => {
            const isActive = i === activeStep;
            return (
              <div
                key={step.number}
                className="relative flex gap-5 pb-8 transition-opacity duration-500 ease-in-out"
                style={{ opacity: isActive ? 1 : 0.2 }}
              >
                {/* Vertical connector line */}
                {i < steps.length - 1 && (
                  <span
                    className="absolute top-8 left-[15px] h-[calc(100%-2rem)] w-px bg-paper/15"
                    aria-hidden="true"
                  />
                )}
                {/* Step number circle */}
                <span
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[0.65rem] font-bold tabular-nums transition-all duration-500 ${
                    isActive
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-paper/20 text-paper/60"
                  }`}
                >
                  {step.number}
                </span>
                {/* Content */}
                <div className="pt-0.5">
                  <h3
                    className={`text-sm font-semibold transition-colors duration-500 ${
                      isActive ? "text-paper" : "text-paper/50"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-1 text-[0.82rem] leading-[1.6] transition-colors duration-500 ${
                      isActive ? "text-paper/75" : "text-paper/30"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
