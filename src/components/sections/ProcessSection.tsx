import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { processSteps } from "@/data/process-steps";

const icons: Record<string, React.ReactNode> = {
  handshake: (
    <svg className="h-7 w-7 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3.15m3.15-3.15v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075-5.925v-1.5a1.575 1.575 0 0 1 3.15 0v3.15m0 0v2.775a1.575 1.575 0 0 1-3.15 0V9m3.15 0h1.5a1.575 1.575 0 0 1 0 3.15H18m-3-3v-1.5m0 0a1.575 1.575 0 0 0-3.15 0m3.15 0v1.5" />
    </svg>
  ),
  home: (
    <svg className="h-7 w-7 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955a1.126 1.126 0 0 1 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  "trending-up": (
    <svg className="h-7 w-7 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
    </svg>
  ),
};

export function ProcessSection() {
  return (
    <SectionWrapper id="process" bg="darker">
      <ScrollReveal>
        <div className="text-center max-w-xl mx-auto">
          <Overline>How It Works</Overline>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
            Three Steps to Passive Income
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            Getting started is simple. No long-term contracts, no hidden fees.
          </p>
        </div>
      </ScrollReveal>

      <div className="relative mt-16">
        {/* Connecting line (desktop) */}
        <div className="absolute top-12 left-[16%] right-[16%] hidden h-px bg-gradient-to-r from-transparent via-[var(--theme-border)] to-transparent md:block" />

        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {processSteps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.15}>
              <div className="flex flex-col items-center text-center group">
                <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-icon-bg)] transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-[var(--theme-surface-hover)] group-hover:border-[var(--theme-border-hover)]">
                  {icons[step.icon]}
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-accent-500 text-xs font-bold text-white shadow-md">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[var(--theme-heading)] mb-2">
                  {step.title}
                </h3>
                <p className="max-w-xs text-sm leading-relaxed text-[var(--theme-text-secondary)]">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
