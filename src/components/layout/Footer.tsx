import Link from "next/link";
import { NAV_LINKS, SITE, DEMO_BADGE } from "@/lib/site";

// Hardcoded for deterministic prerendering. Update annually.
const CURRENT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-cream/70">
      {/* Demo badge strip */}
      <div className="bg-gold/10 border-t border-gold/20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-3">
          <p className="text-center text-[11px] tracking-[0.18em] uppercase text-gold/80 font-medium">
            {DEMO_BADGE}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-baseline gap-2 mb-5">
              <span className="font-serif text-2xl font-semibold text-cream tracking-[0.04em]">SAVOUR</span>
              <span className="font-serif text-2xl font-light text-gold tracking-[0.18em]">HOUSE</span>
            </Link>
            <p className="text-sm leading-relaxed text-cream/70 max-w-xs">
              {SITE.description}
            </p>
            <p className="mt-5 font-serif italic text-gold/90 text-sm">
              "{SITE.tagline}"
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/70 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/reservations"
                  className="text-sm text-cream/70 hover:text-cream transition-colors"
                >
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-5">
              Visit Us
            </h3>
            <address className="not-italic text-sm text-cream/70 leading-relaxed space-y-2">
              <p>{SITE.address.line1}</p>
              <p>{SITE.address.line2}</p>
              <p>{SITE.address.city}, {SITE.address.country}</p>
            </address>
            <div className="mt-4 space-y-2">
              <p className="text-sm text-cream/70">{SITE.phone}</p>
              <a
                href={SITE.emailHref}
                className="block text-sm text-cream/70 hover:text-cream transition-colors"
              >
                {SITE.email}
              </a>
            </div>
          </div>

          {/* Hours + Social */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-5">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-sm text-cream/70">
              {SITE.openingHours.map((entry) => (
                <li key={entry.day} className="flex flex-col">
                  <span className="text-cream/90 font-medium">{entry.day}</span>
                  <span className="text-cream/60">{entry.hours}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3">
              {SITE.social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="text-xs uppercase tracking-[0.18em] text-cream/60 hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-0.5"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <p className="text-xs text-cream/50">
            &copy; {CURRENT_YEAR} Savour House. All rights reserved. A portfolio concept project.
          </p>
          <p className="text-xs text-cream/40">
            Fictional restaurant — for demonstration purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
