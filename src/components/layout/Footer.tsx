import { Container } from "@/components/ui/Container";
import { SITE_NAME, NAV_LINKS } from "@/lib/constants";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com/astrobnb",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com/astrobnb",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/astrobnb",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@astrobnb",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.26 8.26 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.12z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/astrobnb",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--theme-divider)] bg-[var(--theme-bg-alt)] py-24 transition-colors duration-400">
      <Container>
        <div className="grid gap-16 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-xl font-black uppercase tracking-[0.3em] text-[var(--theme-heading)]">
              {SITE_NAME}
            </div>
            <p className="mt-8 text-sm leading-[1.8] text-[var(--theme-text-muted)] max-w-sm font-medium">
              Full-service short-term rental management across Canada.
              We handle everything so you can earn passive income without the hassle.
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text-muted)] transition-all duration-300 hover:border-accent-400/30 hover:bg-accent-400/10 hover:text-accent-400 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-heading)]">
              Navigate
            </h4>
            <nav className="mt-8 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-bold text-[var(--theme-text-muted)] hover:text-accent-400 transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-1">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-heading)]">
              Contact
            </h4>
            <div className="mt-8 flex flex-col gap-4 text-xs font-bold text-[var(--theme-text-muted)]">
              <a
                href="tel:+17059701493"
                className="hover:text-accent-400 transition-colors duration-300"
              >
                +1 (705) 970-1493
              </a>
              <a
                href="mailto:admin@astrobnb.ca"
                className="hover:text-accent-400 transition-colors duration-300"
              >
                admin@astrobnb.ca
              </a>
              <a
                href="mailto:founder.shivansh@astrobnb.ca"
                className="hover:text-accent-400 transition-colors duration-300"
              >
                founder.shivansh@astrobnb.ca
              </a>
              <p>404 | 131 Notch Hill Road<br />Kingston, ON K7M 2X4</p>
            </div>
          </div>

          {/* Bottom links (mobile centric or extra col) */}
          <div className="hidden lg:block lg:col-span-1">
            {/* Optional extra links or empty space for luxury spacing */}
          </div>
        </div>

        <div className="mt-32 flex flex-col items-center justify-between gap-8 border-t border-[var(--theme-divider)] pt-12 md:flex-row">
          <div className="text-[9px] font-bold uppercase tracking-[0.4em] text-[var(--theme-text-muted)]">
            &copy; {currentYear} {SITE_NAME} Group. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-[9px] font-bold uppercase tracking-[0.4em] text-[var(--theme-text-muted)]">
            <a href="#" className="hover:text-[var(--theme-text-secondary)]">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--theme-text-secondary)]">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
