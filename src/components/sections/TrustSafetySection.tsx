import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { Card } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { trustItems } from "@/data/trust-items";

const icons: Record<string, React.ReactNode> = {
  "shield-check": (
    <svg className="h-6 w-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  ),
  banknote: (
    <svg className="h-6 w-6 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
    </svg>
  ),
  headphones: (
    <svg className="h-6 w-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  ),
};

export function TrustSafetySection() {
  return (
    <SectionWrapper id="trust" bg="dark">
      <ScrollReveal>
        <div className="text-center max-w-xl mx-auto">
          <Overline>Peace of Mind</Overline>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
            Your Property Is in Safe Hands
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            Your biggest concern: &ldquo;What if guests throw a party?&rdquo; Here&rsquo;s how we protect your investment.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
        {trustItems.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.15}>
            <Card className="text-center h-full">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--theme-icon-bg)] transition-all duration-500 group-hover:scale-105">
                {icons[item.icon]}
              </div>
              <h3 className="text-base font-bold text-[var(--theme-heading)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--theme-text-secondary)]">
                {item.description}
              </p>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
