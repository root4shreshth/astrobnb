import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TRUST_BADGES = [
  { name: "Airbnb", logo: "Airbnb" },
  { name: "Vrbo", logo: "Vrbo" },
  { name: "Booking.com", logo: "Booking.com" },
  { name: "Expedia", logo: "Expedia" },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center bg-dark-950 overflow-hidden"
    >
      {/* Cinematic Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 opacity-45 mix-blend-luminosity"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-dark-950/20" />

        {/* Subtle decorative glow */}
        <div className="absolute -top-[10%] -right-[5%] h-[500px] w-[500px] rounded-full bg-accent-500/8 blur-[120px]" />
      </div>

      <Container className="relative z-10 pb-44 pt-32">
        <div className="max-w-2xl">
          <ScrollReveal>
            <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-400">
              <span className="inline-block h-[1px] w-10 bg-gradient-to-r from-accent-400 to-transparent" />
              Short-Term Rental Management
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
              We Manage Your Rentals.{" "}
              <span className="text-accent-400">You Keep the Profits.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/45 md:text-lg">
              Full-service management with an <span className="text-white/70 font-medium">80/20 revenue split</span>. Earn passive income without lifting a finger.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.45}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="#calculator" variant="primary">
                Calculate Your Revenue
              </Button>
              <Button href="#process" variant="secondary">
                How It Works
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </Container>

      {/* Trust bar */}
      <div className="absolute bottom-0 left-0 right-0">
        <Container>
          <ScrollReveal delay={0.7}>
            <div className="mb-8 flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-white/5 bg-white/[0.02] px-6 py-4 backdrop-blur-md md:gap-12">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/20">
                Listed on
              </span>
              {TRUST_BADGES.map((badge) => (
                <span
                  key={badge.name}
                  className="text-xs font-bold text-white/20 transition-colors duration-300 hover:text-white/50"
                >
                  {badge.logo}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </div>
    </section>
  );
}
