"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Observe data-theme attribute changes
  useEffect(() => {
    const html = document.documentElement;
    const updateTheme = () => {
      setTheme((html.getAttribute("data-theme") as "dark" | "light") || "dark");
    };
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  const isLight = theme === "light";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
        scrolled
          ? isLight
            ? "bg-[var(--theme-header-bg)] py-4 backdrop-blur-2xl border-b border-[var(--theme-header-border)] shadow-sm"
            : "bg-dark-950/70 py-4 backdrop-blur-2xl border-b border-white/5"
          : "bg-transparent py-7"
      )}
    >
      <Container>
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="relative z-50 flex items-center gap-2 group">
            <Image
              src={isLight && scrolled ? "/images/logo.png" : "/images/logo-white.png"}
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
                className={cn(
                  "group relative text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                  isLight && scrolled
                    ? "text-gray-400 hover:text-gray-900"
                    : "text-white/50 hover:text-white"
                )}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-accent-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <ThemeToggle />
            <Button
              href="#calculator"
              variant="primary"
              className="!py-2.5 !px-7 !text-[10px]"
            >
              Get Estimate
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="group relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
            >
              <span className={cn(
                "block h-0.5 w-6 transition-all duration-500",
                isLight && scrolled && !mobileOpen ? "bg-gray-800" : "bg-white",
                mobileOpen && "translate-y-2 rotate-45 bg-white"
              )} />
              <span className={cn(
                "block h-0.5 w-6 transition-all duration-500",
                isLight && scrolled && !mobileOpen ? "bg-gray-800" : "bg-white",
                mobileOpen && "opacity-0 scale-0"
              )} />
              <span className={cn(
                "block h-0.5 w-6 transition-all duration-500",
                isLight && scrolled && !mobileOpen ? "bg-gray-800" : "bg-white",
                mobileOpen && "-translate-y-2 -rotate-45 bg-white"
              )} />
            </button>
          </div>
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
