"use client";

import { useState, useCallback } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { locations } from "@/data/locations";
import { cn, isValidEmail } from "@/lib/utils";

// Cal.com configuration — reads from env
const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK || "astrobnb/consultation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CalFunction = (...args: any[]) => void;

type Step = "bedrooms" | "location" | "contact" | "submitting" | "success";

const bedroomOptions = [
  { value: 0, label: "Studio" },
  { value: 1, label: "1 Bed" },
  { value: 2, label: "2 Bed" },
  { value: 3, label: "3 Bed" },
  { value: 4, label: "4+" },
];

export function RevenueCalculator() {
  const [step, setStep] = useState<Step>("bedrooms");
  const [bedrooms, setBedrooms] = useState<number | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [otherLocation, setOtherLocation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const handleBedroomSelect = (value: number) => {
    setBedrooms(value);
    setTimeout(() => setStep("location"), 400);
  };

  const handleLocationSelect = (value: string) => {
    setLocation(value);
    if (value !== "other") {
      setTimeout(() => setStep("contact"), 400);
    }
  };

  const handleOtherLocationConfirm = () => {
    if (otherLocation.trim()) {
      setLocation(otherLocation.trim());
      setStep("contact");
    }
  };

  const handleSubmit = async () => {
    setEmailError("");
    setPhoneError("");

    if (!isValidEmail(email)) {
      setEmailError("Enter a valid email address");
      return;
    }

    setStep("submitting");

    try {
      const lead = {
        id: crypto.randomUUID(),
        bedrooms,
        location,
        email,
        phone: phone || undefined,
        status: "new",
        notes: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const existing = JSON.parse(localStorage.getItem("astrobnb_leads") || "[]");
      existing.push(lead);
      localStorage.setItem("astrobnb_leads", JSON.stringify(existing));

      await new Promise((resolve) => setTimeout(resolve, 2000));
      setStep("success");
    } catch {
      setStep("contact");
    }
  };

  const goBack = () => {
    if (step === "location") setStep("bedrooms");
    if (step === "contact") setStep("location");
  };

  const openCalPopup = useCallback(() => {
    const w = window as typeof window & { Cal?: CalFunction };
    if (w.Cal) {
      w.Cal("modal", {
        calLink: CAL_LINK,
        config: { layout: "month_view", theme: "dark" },
      });
    } else {
      window.open(`https://app.cal.com/${CAL_LINK}`, "_blank", "noopener,noreferrer");
    }
  }, []);

  const currentStepIndex = step === "bedrooms" ? 0 : step === "location" ? 1 : 2;

  return (
    <SectionWrapper id="calculator" bg="glass">
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-6 py-10 shadow-[0_4px_24px_var(--theme-shadow)] backdrop-blur-xl md:px-10 md:py-12">
        <div className="text-center">
          <ScrollReveal>
            <Overline>Revenue Estimator</Overline>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
              How Much Could You Earn?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--theme-text-secondary)]">
              Get a personalized revenue estimate for your property in under a minute.
            </p>
          </ScrollReveal>
        </div>

        {/* Progress indicator */}
        {step !== "submitting" && step !== "success" && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={cn(
                  "h-1 rounded-full transition-all duration-500",
                  i === currentStepIndex
                    ? "w-10 bg-accent-500"
                    : i < currentStepIndex
                      ? "w-3 bg-accent-500/40"
                      : "w-3 bg-[var(--theme-text-muted)]"
                )}
              />
            ))}
          </div>
        )}

        <div className="mt-10 min-h-[260px]">
          {/* Step 1: Bedrooms */}
          {step === "bedrooms" && (
            <div className="space-y-8">
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[var(--theme-text-secondary)]">
                Number of Bedrooms
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {bedroomOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleBedroomSelect(opt.value)}
                    className={cn(
                      "flex h-18 w-18 flex-col items-center justify-center rounded-2xl border-2 transition-all duration-300",
                      bedrooms === opt.value
                        ? "border-accent-500 bg-accent-500/10 text-accent-400 scale-105"
                        : "border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)] hover:border-[var(--theme-border-hover)] hover:bg-[var(--theme-surface-hover)]"
                    )}
                  >
                    <span className="text-xl font-bold">
                      {opt.value === 0 ? "S" : opt.value === 4 ? "4+" : opt.value}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5 opacity-50">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === "location" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={goBack}
                  className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-accent-400 transition-colors"
                >
                  &larr; Back
                </button>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)]">Step 2 of 3</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {locations.map((loc) => (
                  <button
                    key={loc.value}
                    onClick={() => handleLocationSelect(loc.value)}
                    className={cn(
                      "rounded-xl border-2 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300",
                      location === loc.value
                        ? "border-accent-500 bg-accent-500/10 text-accent-400"
                        : "border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)] hover:border-[var(--theme-border-hover)]"
                    )}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
              {location === "other" && (
                <div className="flex items-center gap-3">
                  <Input
                    label=""
                    value={otherLocation}
                    onChange={setOtherLocation}
                    placeholder="Enter your city..."
                    className="flex-1 !space-y-0"
                  />
                  <Button onClick={handleOtherLocationConfirm} className="!py-3">Next</Button>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Contact */}
          {step === "contact" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={goBack}
                  className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)] hover:text-accent-400 transition-colors"
                >
                  &larr; Back
                </button>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)]">Step 3 of 3</span>
              </div>
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.15em] text-[var(--theme-text-secondary)]">
                Where should we send your estimate?
              </h3>
              <div className="space-y-4">
                <Input
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(val) => { setEmail(val); setEmailError(""); }}
                  placeholder="you@example.com"
                  required
                  error={emailError}
                />
                <Input
                  label="Phone (Optional)"
                  type="tel"
                  value={phone}
                  onChange={(val) => { setPhone(val); setPhoneError(""); }}
                  placeholder="+1 (555) 000-0000"
                  error={phoneError}
                />
              </div>
              <Button onClick={handleSubmit} disabled={!email} className="w-full">
                Get My Estimate
              </Button>
              <p className="text-center text-[10px] text-[var(--theme-text-muted)]">
                We&rsquo;ll send a detailed revenue report within 24 hours.
              </p>
            </div>
          )}

          {/* Submitting */}
          {step === "submitting" && (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="relative h-14 w-14">
                <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-[var(--theme-border)] border-t-accent-500" />
              </div>
              <p className="mt-8 text-sm font-bold text-[var(--theme-text)] uppercase tracking-widest">
                Calculating<span className="animate-pulse">...</span>
              </p>
              <p className="mt-2 text-xs text-[var(--theme-text-muted)]">Analyzing market data for your area</p>
            </div>
          )}

          {/* Success */}
          {step === "success" && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent-500/10">
                <svg className="h-8 w-8 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--theme-heading)]">Your Estimate Is on Its Way!</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--theme-text-secondary)]">
                We&rsquo;ve received your details and will send a personalized revenue report to{" "}
                <span className="text-accent-400 font-medium">{email}</span> within 24 hours.
              </p>
              <Button href="#hero" variant="secondary" className="mt-8">
                Back to Top
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* CTA below calculator — Book a consultation */}
      <ScrollReveal delay={0.3}>
        <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-accent-500/10 bg-accent-500/5 px-8 py-8 text-center backdrop-blur-sm">
          <h3 className="text-base font-bold text-[var(--theme-heading)]">
            Want a Deeper Breakdown?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            Let us analyze your property in detail for free. We&apos;ll provide a comprehensive revenue
            projection and show you exactly how we can maximize your earnings.
          </p>
          <div className="mt-6">
            <Button onClick={openCalPopup} variant="primary">
              Book a Free Consultation
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
