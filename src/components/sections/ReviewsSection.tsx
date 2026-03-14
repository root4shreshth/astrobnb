"use client";

import { useState, useEffect, useCallback } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { reviews, type Review } from "@/data/reviews";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < rating ? "text-gold-500" : "text-[var(--theme-text-muted)]"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review, isActive }: { review: Review; isActive: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
        isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8 pointer-events-none"
      }`}
    >
      <div className="mx-auto w-full max-w-2xl rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-card-bg)] px-8 py-10 backdrop-blur-xl md:px-12 md:py-12 shadow-[0_2px_8px_var(--theme-shadow)]">
        <StarRating rating={review.rating} />

        <blockquote className="mt-6 text-base leading-relaxed text-[var(--theme-text-secondary)] md:text-lg md:leading-relaxed">
          &ldquo;{review.quote}&rdquo;
        </blockquote>

        <div className="mt-8 flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-500/15 text-sm font-bold text-accent-400">
            {review.name.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--theme-heading)]">{review.name}</div>
            <div className="text-xs text-[var(--theme-text-muted)]">
              {review.role} &middot; {review.location}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const prevReview = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  // Auto-rotate every 6 seconds
  useEffect(() => {
    const timer = setInterval(nextReview, 6000);
    return () => clearInterval(timer);
  }, [nextReview]);

  return (
    <SectionWrapper id="reviews" bg="darker">
      <ScrollReveal>
        <div className="text-center max-w-xl mx-auto">
          <Overline>What Our Clients Say</Overline>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
            Trusted by Property Owners Across Canada
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            Real reviews from property owners and guests who trust AstroBnB with their investments and stays.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="relative mt-12 min-h-[320px] md:min-h-[280px]">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} isActive={i === activeIndex} />
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={prevReview}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-text-muted)] transition-all duration-300 hover:border-accent-400/30 hover:text-accent-400"
            aria-label="Previous review"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>

          <div className="flex items-center gap-1.5">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeIndex
                    ? "w-6 bg-accent-400"
                    : "w-1.5 bg-[var(--theme-text-muted)] hover:bg-[var(--theme-text-secondary)]"
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextReview}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--theme-border)] text-[var(--theme-text-muted)] transition-all duration-300 hover:border-accent-400/30 hover:text-accent-400"
            aria-label="Next review"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
