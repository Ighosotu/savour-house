import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Savour House — phone, email, fictional Lagos address, opening hours and a contact form.",
  openGraph: {
    title: "Contact · Savour House",
    description: "Get in touch with Savour House — phone, email, address and contact form.",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest text-cream pt-32 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="eyebrow text-gold mb-5">Contact</div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] font-medium tracking-tight">
              We'd Love to
              <br />
              <span className="text-gold italic font-normal">Hear From You.</span>
            </h1>
            <p className="mt-7 text-base sm:text-lg lg:text-xl text-cream/80 max-w-2xl leading-relaxed">
              Questions, feedback, private events, press — whatever brings you here, we're listening.
              Use the form below, or reach us directly using the details on this page.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Contact details */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <div className="mb-10">
                <div className="eyebrow mb-4">Send a Message</div>
                <h2 className="font-serif text-3xl sm:text-4xl text-forest leading-tight font-medium">
                  How can we help?
                </h2>
              </div>
              <ContactForm />
            </div>

            {/* Contact details */}
            <aside className="lg:pt-32 space-y-8">
              {/* Address */}
              <div className="bg-cream-light border border-cream-dark p-6 lg:p-8">
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-4">
                  Visit Us
                </h3>
                <address className="not-italic text-sm text-charcoal leading-relaxed">
                  {SITE.address.line1}<br />
                  {SITE.address.line2}<br />
                  {SITE.address.city}, {SITE.address.country}<br />
                  {SITE.address.postalCode}
                </address>
                <p className="mt-3 text-xs text-charcoal-muted italic">
                  Fictional address for portfolio demonstration.
                </p>
              </div>

              {/* Phone + Email */}
              <div className="bg-cream-light border border-cream-dark p-6 lg:p-8">
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-4">
                  Reach Us
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <span className="text-charcoal-muted block text-xs uppercase tracking-[0.14em] mb-1">Phone</span>
                    <a href={SITE.phoneHref} className="text-forest hover:text-gold transition-colors">
                      {SITE.phone}
                    </a>
                    <p className="text-xs text-charcoal-muted italic mt-0.5">Demo number.</p>
                  </li>
                  <li className="pt-2 border-t border-cream-dark">
                    <span className="text-charcoal-muted block text-xs uppercase tracking-[0.14em] mb-1 mt-2">Email</span>
                    <a href={SITE.emailHref} className="text-forest hover:text-gold transition-colors">
                      {SITE.email}
                    </a>
                    <p className="text-xs text-charcoal-muted italic mt-0.5">Demo email.</p>
                  </li>
                </ul>
              </div>

              {/* Hours */}
              <div className="bg-cream-light border border-cream-dark p-6 lg:p-8">
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-4">
                  Opening Hours
                </h3>
                <ul className="space-y-2 text-sm">
                  {SITE.openingHours.map((h) => (
                    <li key={h.day} className="flex justify-between">
                      <span className="text-charcoal">{h.day}</span>
                      <span className="text-charcoal-muted">{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div className="bg-forest text-cream p-6 lg:p-8">
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-4">
                  Follow Us
                </h3>
                <ul className="space-y-2 text-sm">
                  {SITE.social.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        className="flex justify-between text-cream/80 hover:text-gold transition-colors"
                      >
                        <span>{s.name}</span>
                        <span className="text-cream/60">{s.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-cream/50 italic">Demo social profiles.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="relative bg-cream-dark py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="relative aspect-[16/9] lg:aspect-[3/1] bg-forest overflow-hidden">
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(197,164,109,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(197,164,109,0.4) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(197,164,109,0.5), transparent 70%)",
              }}
              aria-hidden="true"
            />

            {/* Center marker */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div className="relative">
                <span className="absolute -inset-6 rounded-full border border-gold/30 animate-ping" />
                <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-forest"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-7.5-7-13a7 7 0 1 1 14 0c0 5.5-7 13-7 13z" />
                    <circle cx="12" cy="8" r="2.5" />
                  </svg>
                </div>
              </div>
              <p className="mt-5 font-serif text-xl text-cream">Savour House</p>
              <p className="mt-1 text-sm text-cream/70">{SITE.address.full}</p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-gold/80">
                Fictional location · portfolio demo
              </p>
            </div>

            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-10 h-10 border-l-2 border-t-2 border-gold/50" />
            <div className="absolute top-4 right-4 w-10 h-10 border-r-2 border-t-2 border-gold/50" />
            <div className="absolute bottom-4 left-4 w-10 h-10 border-l-2 border-b-2 border-gold/50" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-r-2 border-b-2 border-gold/50" />
          </div>
        </div>
      </section>
    </>
  );
}
