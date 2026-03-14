"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { comparisonData, strStats } from "@/data/comparison";

function CheckIcon() {
  return (
    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500/15">
      <svg className="h-3 w-3 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
    </div>
  );
}

function XIcon() {
  return (
    <svg className="h-4 w-4 shrink-0 text-[var(--theme-text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

export function ComparisonSection() {
  return (
    <SectionWrapper id="comparison" bg="glass">
      <ScrollReveal>
        <div className="text-center max-w-xl mx-auto">
          <Overline>Why Short-Term?</Overline>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
            The Numbers Speak for Themselves
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            See why smart property owners are switching from long-term leases to short-term management.
          </p>
        </div>
      </ScrollReveal>

      {/* Stats Highlight Bar */}
      <ScrollReveal delay={0.15}>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {strStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-accent-500/15 bg-accent-500/5 px-5 py-5 text-center backdrop-blur-sm"
            >
              <div className="text-2xl font-extrabold text-accent-400 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-bold text-[var(--theme-text-secondary)]">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[10px] text-[var(--theme-text-muted)]">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Desktop Table */}
      <ScrollReveal delay={0.3}>
        <div className="mt-10 hidden md:block overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] backdrop-blur-xl">
          <div className="grid grid-cols-2">
            <div className="border-b border-r border-[var(--theme-border)] bg-[var(--theme-icon-bg)] px-8 py-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--theme-text-muted)]">
                Traditional Lease
              </h3>
            </div>
            <div className="border-b border-[var(--theme-border)] bg-accent-500/8 px-8 py-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-400">
                AstroBnB Short-Term
              </h3>
            </div>
          </div>

          {comparisonData.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-2 border-b border-[var(--theme-border)] last:border-0 transition-colors duration-300 hover:bg-[var(--theme-icon-bg)]"
            >
              <div className="flex items-center gap-4 border-r border-[var(--theme-border)] px-8 py-4">
                <XIcon />
                <span className="text-sm text-[var(--theme-text-muted)]">{item.longTerm}</span>
              </div>
              <div className="flex items-center gap-4 px-8 py-4">
                <CheckIcon />
                <span className="text-sm font-medium text-[var(--theme-text)]">{item.shortTerm}</span>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Mobile Cards */}
      <div className="mt-10 md:hidden space-y-4">
        <ScrollReveal delay={0.3}>
          <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)] mb-5">
              Traditional Lease
            </h3>
            <div className="space-y-4">
              {comparisonData.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <XIcon />
                  <span className="text-sm text-[var(--theme-text-muted)]">{item.longTerm}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="rounded-2xl border border-accent-500/20 bg-accent-500/5 p-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-accent-400 mb-5">
              AstroBnB Short-Term
            </h3>
            <div className="space-y-4">
              {comparisonData.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="text-sm font-medium text-[var(--theme-text)]">{item.shortTerm}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}
