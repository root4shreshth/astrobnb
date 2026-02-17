"use client";

import { useEffect, useCallback } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

// Cal.com configuration — reads from env or falls back to defaults
const CAL_API_KEY = process.env.NEXT_PUBLIC_CAL_API_KEY || "";
const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK || "astrobnb/consultation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CalFunction = (...args: any[]) => void;

function WaveLine({
  className,
  speed,
  path,
  strokeWidth = 1.5,
}: {
  className?: string;
  speed: string;
  path?: string;
  strokeWidth?: number;
}) {
  const defaultPath =
    "M0,40 C150,80 350,0 600,40 C850,80 1050,0 1200,40 C1350,80 1550,0 1800,40 C2050,80 2250,0 2400,40";

  return (
    <div className={`absolute left-0 w-[200%] ${className}`}>
      <svg
        viewBox="0 0 2400 80"
        preserveAspectRatio="none"
        className={`h-full w-full ${speed}`}
      >
        <path
          d={path || defaultPath}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
      </svg>
    </div>
  );
}

export function CTASection() {
  // Load Cal.com embed snippet and initialize with API key
  useEffect(() => {
    if (typeof window === "undefined") return;

    const w = window as typeof window & {
      Cal?: CalFunction & { loaded?: boolean; ns?: Record<string, CalFunction>; q?: unknown[] };
    };

    // Only load once
    if (w.Cal?.loaded) return;

    // Cal.com embed snippet (official IIFE loader)
    (function (C: typeof window, A: string, L: string) {
      const p = function (a: { q?: unknown[] }, ar: unknown[]) { a.q = a.q || []; a.q.push(ar); };
      const d = C.document;
      type CalFn = ((...args: unknown[]) => void) & {
        q?: unknown[];
        ns?: Record<string, CalFunction>;
        loaded?: boolean;
      };
      const cal: CalFn = function (...args: unknown[]) {
        const ns = args[0];
        if (typeof ns === "string") {
          cal.ns = cal.ns || {};
          if (!cal.ns[ns]) {
            cal.ns[ns] = function (...nsArgs: unknown[]) { p(cal.ns![ns] as { q?: unknown[] }, nsArgs); };
            (cal.ns[ns] as { q?: unknown[] }).q = (cal.ns[ns] as { q?: unknown[] }).q || [];
          }
          p(cal, ["initNamespace", ns]);
          return;
        }
        p(cal, args);
      };
      cal.loaded = false;
      cal.ns = {};
      cal.q = cal.q || [];
      (C as unknown as Record<string, unknown>)[L] = cal;
      const s = d.createElement("script");
      s.src = A;
      s.async = true;
      d.head.appendChild(s);
    })(window, "https://app.cal.com/embed/embed.js", "Cal");

    // Initialize Cal with API key
    if (w.Cal) {
      w.Cal("init", {
        origin: "https://app.cal.com",
        ...(CAL_API_KEY ? { apiKey: CAL_API_KEY } : {}),
      });

      // Style the embed modal to match our dark theme
      w.Cal("ui", {
        theme: "dark",
        styles: { branding: { brandColor: "#0072b5" } },
      });
    }
  }, []);

  const openCalPopup = useCallback(() => {
    const w = window as typeof window & { Cal?: CalFunction };
    if (w.Cal) {
      w.Cal("modal", {
        calLink: CAL_LINK,
        config: { layout: "month_view", theme: "dark" },
      });
    } else {
      // Fallback: open Cal.com in new tab
      window.open(`https://app.cal.com/${CAL_LINK}`, "_blank", "noopener,noreferrer");
    }
  }, []);

  return (
    <section
      id="cta"
      className="relative bg-dark-950 py-20 md:py-28 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,114,181,0.06)_0%,_transparent_60%)]" />

      {/* Animated white wave lines — 6 total at varying opacities */}
      <div className="absolute inset-0 pointer-events-none">
        <WaveLine
          className="top-[8%] h-10 text-white/[0.08]"
          speed="animate-wave-slow"
          strokeWidth={1}
        />
        <WaveLine
          className="top-[22%] h-12 text-white/[0.12]"
          speed="animate-wave-mid"
          path="M0,40 C100,70 300,10 500,40 C700,70 900,10 1100,40 C1300,70 1500,10 1700,40 C1900,70 2100,10 2400,40"
          strokeWidth={1.5}
        />
        <WaveLine
          className="top-[40%] h-14 text-white/[0.15]"
          speed="animate-wave-fast"
          strokeWidth={2}
        />
        <WaveLine
          className="top-[55%] h-10 text-white/[0.10]"
          speed="animate-wave-slow"
          path="M0,30 C200,65 400,5 700,35 C1000,65 1200,5 1500,35 C1800,65 2000,5 2400,35"
          strokeWidth={1.5}
        />
        <WaveLine
          className="bottom-[18%] h-12 text-white/[0.07]"
          speed="animate-wave-mid"
          path="M0,45 C180,75 380,15 600,45 C820,75 1020,15 1200,45 C1380,75 1580,15 1800,45 C2020,75 2220,15 2400,45"
          strokeWidth={1}
        />
        <WaveLine
          className="bottom-[6%] h-10 text-white/[0.05]"
          speed="animate-wave-fast"
          strokeWidth={1}
        />
      </div>

      <Container className="relative z-10 text-center">
        <ScrollReveal>
          <span className="mb-4 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-400">
            <span className="inline-block h-px w-8 bg-gradient-to-r from-accent-400 to-transparent" />
            Get Started
            <span className="inline-block h-px w-8 bg-gradient-to-l from-accent-400 to-transparent" />
          </span>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Ready to Earn Passive Income?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/40">
            Join property owners across Canada who trust AstroBnB to manage
            their short-term rentals.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#calculator" variant="primary">
              Get Free Revenue Estimate
            </Button>
            <Button onClick={openCalPopup} variant="outline-white">
              Book a Call
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
