"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
        scrolled
          ? "bg-dark-950/70 py-4 backdrop-blur-2xl border-b border-white/5"
          : "bg-transparent py-7"
      )}
    >
      <Container>
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="relative z-50 flex items-center gap-2 group">
            <Image
              src="/images/logo-white.png"
              alt="AstroBnB"
              width={140}
              height={40}
              className="h-9 w-auto transition-transform duration-500 group-hover:scale-105"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-12 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[11px] font-bold uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-accent-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <Button
              href="#calculator"
              variant="primary"
              className="!py-2.5 !px-7 !text-[10px]"
            >
              Get Estimate
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="group relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Toggle menu"
          >
            <span className={cn(
              "block h-0.5 w-6 bg-white transition-all duration-500",
              mobileOpen && "translate-y-2 rotate-45"
            )} />
            <span className={cn(
              "block h-0.5 w-6 bg-white transition-all duration-500",
              mobileOpen && "opacity-0 scale-0"
            )} />
            <span className={cn(
              "block h-0.5 w-6 bg-white transition-all duration-500",
              mobileOpen && "-translate-y-2 -rotate-45"
            )} />
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex items-center justify-center bg-dark-950 transition-all duration-700",
          mobileOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        )}
      >
        <div className="flex flex-col items-center gap-8 text-center">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "text-2xl font-bold uppercase tracking-[0.3em] text-white/40 transition-all hover:text-accent-400 hover:scale-110",
                mobileOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              )}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link.label}
            </a>
          ))}
          <Button
            href="#calculator"
            variant="primary"
            className="mt-4"
            onClick={() => setMobileOpen(false)}
          >
            Get Free Estimate
          </Button>
        </div>
      </div>
    </header>
  );
}
