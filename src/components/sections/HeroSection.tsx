"use client";

import { useState, useEffect, useCallback } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TRUST_BADGES = [
  { name: "Airbnb", logo: "Airbnb" },
  { name: "Vrbo", logo: "Vrbo" },
  { name: "Booking.com", logo: "Booking.com" },
  { name: "Expedia", logo: "Expedia" },
  { name: "Google", logo: "Google" },
  { name: "Tripadvisor", logo: "Tripadvisor" },
];

const SLIDESHOW_IMAGES = [
  // Real AstroBnB property photos
  "/images/properties/cottage-lake-view.jpg",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
  "/images/properties/cottage-living-room.jpg",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
  "/images/properties/cottage-vaulted-ceiling.jpg",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80",
  "/images/properties/kingston-heritage-bedroom.jpg",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80",
  "/images/properties/cottage-exterior-back.jpg",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80",
  "/images/properties/kingston-city-view.jpg",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80",
  "/images/properties/cottage-dining-snow.jpg",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80",
  "/images/properties/cottage-hot-tub.jpg",
  "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1920&q=80",
];

const SLIDE_INTERVAL = 5000;

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    setIsLoaded(true);
    const timer = setInterval(nextSlide, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Preload images
  useEffect(() => {
    SLIDESHOW_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center bg-dark-950 overflow-hidden"
    >
      {/* Cinematic Slideshow Background */}
      <div className="absolute inset-0">
        {SLIDESHOW_IMAGES.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 transition-opacity duration-[1500ms] ease-in-out"
            style={{
              backgroundImage: `url('${src}')`,
              opacity: isLoaded && i === currentIndex ? 0.65 : 0,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-dark-950/10" />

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

      {/* Slide indicators */}
      <div className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1.5 md:flex">
        {SLIDESHOW_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === currentIndex
                ? "w-6 bg-accent-400"
                : "w-1.5 bg-white/15 hover:bg-white/30"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Trust bar — continuous marquee */}
      <div className="absolute bottom-0 left-0 right-0">
        <ScrollReveal delay={0.7}>
          <div className="mb-8 mx-4 md:mx-8 overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] py-4 backdrop-blur-md">
            <div className="flex animate-marquee items-center gap-12 whitespace-nowrap md:gap-16">
              {/* Duplicate set for seamless loop */}
              {[...TRUST_BADGES, ...TRUST_BADGES, ...TRUST_BADGES].map((badge, i) => (
                <span
                  key={`${badge.name}-${i}`}
                  className="inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-white/25"
                >
                  <span className="inline-block h-px w-4 bg-white/10" />
                  {badge.logo}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
