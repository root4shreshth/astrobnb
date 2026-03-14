import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

function FeatureCheck({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <svg
        className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
      <span className="text-xs leading-relaxed text-[var(--theme-text-secondary)]">{text}</span>
    </li>
  );
}

const segments = [
  {
    icon: (
      <svg className="h-6 w-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
      </svg>
    ),
    title: "The Hands-Off Investor",
    subtitle: "Full-Service Management",
    description:
      "We handle everything — cleaning, guest communication, pricing, maintenance. You collect your share every month.",
    badge: "80/20 Revenue Split",
    cta: "Explore Full Management",
    href: "#calculator",
    features: [
      "Professional photography & listing optimization",
      "Dynamic pricing strategy",
      "Guest communication & screening",
      "Cleaning & turnover coordination",
      "Maintenance & emergency support",
      "Monthly reporting & revenue payouts",
    ],
  },
  {
    icon: (
      <svg className="h-6 w-6 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    title: "The Aspiring Host",
    subtitle: "Expert Consultancy",
    description:
      "You keep managing, but we teach you how to earn more. Expert strategy to reach the top 1% of listings.",
    badge: "Personalized Strategy",
    cta: "Explore Consultancy",
    href: "#calculator",
    features: [
      "Listing audit & optimization recommendations",
      "Pricing strategy workshop",
      "Guest communication templates",
      "Interior design & staging advice",
      "Platform setup (Airbnb, Vrbo, Booking.com)",
      "Ongoing mentorship & support",
    ],
  },
];

export function SegmentationSection() {
  return (
    <SectionWrapper id="services" bg="darker">
      <ScrollReveal>
        <div className="text-center max-w-xl mx-auto">
          <Overline>Our Services</Overline>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
            Which Describes You Best?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            Whether you want complete hands-off management or expert guidance, we have a path for you.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
        {segments.map((seg, i) => (
          <ScrollReveal key={seg.title} delay={i * 0.15}>
            <Card className="flex flex-col h-full">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10">
                {seg.icon}
              </div>
              <Badge variant="accent" className="mb-3 self-start">
                {seg.badge}
              </Badge>
              <h3 className="text-base font-bold text-[var(--theme-heading)]">{seg.title}</h3>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent-400">
                {seg.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--theme-text-secondary)]">
                {seg.description}
              </p>

              {/* Expanded feature list */}
              <div className="mt-5 border-t border-[var(--theme-divider)] pt-5">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--theme-text-muted)]">
                  What&apos;s Included
                </p>
                <ul className="space-y-2.5">
                  {seg.features.map((feature) => (
                    <FeatureCheck key={feature} text={feature} />
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Button href={seg.href} variant="primary" className="w-full sm:w-auto">
                  {seg.cta}
                </Button>
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
