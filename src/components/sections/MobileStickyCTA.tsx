"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 0.7;

      const calculator = document.getElementById("calculator");
      let calculatorInView = false;
      if (calculator) {
        const rect = calculator.getBoundingClientRect();
        calculatorInView = rect.top < window.innerHeight && rect.bottom > 0;
      }

      setVisible(scrollY > heroHeight && !calculatorInView);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--theme-border)] bg-[var(--theme-header-bg)] backdrop-blur-xl p-3 safe-area-pb md:hidden transition-all duration-500",
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0 pointer-events-none"
      )}
    >
      <Button href="#calculator" className="w-full !py-3.5">
        Get Free Revenue Estimate
      </Button>
    </div>
  );
}
