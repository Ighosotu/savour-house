"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Detect scroll for solid background transition
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  // On home: transparent over hero, then solid when scrolled.
  // On other pages: solid from the top.
  const transparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent
            ? "bg-transparent"
            : "bg-cream/97 backdrop-blur-md shadow-[0_1px_0_0_rgba(23,61,50,0.08)]"
        }`}
      >
        <nav className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              transparent ? "h-20 lg:h-24" : "h-16 lg:h-[72px]"
            }`}
          >
            {/* Logo / Wordmark */}
            <Link
              href="/"
              aria-label="Savour House — Home"
              className="flex items-center gap-2 group"
            >
              <span
                className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em] transition-colors duration-500 ${
                  transparent ? "text-cream" : "text-forest"
                }`}
              >
                SAVOUR
              </span>
              <span
                className={`font-serif text-xl sm:text-2xl font-light tracking-[0.18em] transition-colors duration-500 ${
                  transparent ? "text-gold" : "text-gold"
                }`}
              >
                HOUSE
              </span>
            </Link>

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                        transparent
                          ? active
                            ? "text-gold"
                            : "text-cream/90 hover:text-gold"
                          : active
                          ? "text-forest"
                          : "text-charcoal-muted hover:text-forest"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute -bottom-1.5 left-0 right-0 mx-auto h-px bg-gold transition-all duration-300 ${
                          active ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Reserve button + mobile toggle */}
            <div className="flex items-center gap-4">
              <Link
                href="/reservations"
                className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-500 rounded-[2px] ${
                  transparent
                    ? "bg-gold text-forest hover:bg-gold-light"
                    : "bg-forest text-cream hover:bg-forest-dark"
                }`}
              >
                Reserve a Table
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                className={`lg:hidden flex flex-col gap-[5px] p-2 -mr-2 transition-colors ${
                  transparent ? "text-cream" : "text-forest"
                }`}
              >
                <span
                  className={`block w-6 h-px bg-current transition-all duration-300 ${
                    mobileOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block w-6 h-px bg-current transition-all duration-300 ${
                    mobileOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block w-6 h-px bg-current transition-all duration-300 ${
                    mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-forest"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <div className="relative h-full flex flex-col justify-center px-8 pt-20">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link, i) => {
              const active = pathname === link.href;
              return (
                <li
                  key={link.href}
                  style={{
                    transitionDelay: mobileOpen ? `${i * 60 + 120}ms` : "0ms",
                  }}
                  className={`transform transition-all duration-500 ${
                    mobileOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                  }`}
                >
                  <Link
                    href={link.href}
                    className={`block py-4 font-serif text-3xl transition-colors ${
                      active ? "text-gold" : "text-cream hover:text-gold"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/reservations"
            className="mt-10 inline-flex items-center justify-center px-6 py-4 bg-gold text-forest font-semibold uppercase tracking-[0.18em] text-xs rounded-[2px] w-full"
          >
            Reserve a Table
          </Link>

          <div className="mt-12 space-y-1 text-cream/60 text-sm">
            <p className="font-medium text-cream/80">{SITE.address.full}</p>
            <p>{SITE.phone}</p>
            <p>{SITE.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}
