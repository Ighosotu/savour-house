import { SITE } from "@/lib/site";

export default function LocationHours() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-start">
          {/* Left: details */}
          <div>
            <div className="eyebrow mb-5">Find Us</div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.05] font-medium text-forest tracking-tight">
              Visit Savour House
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-charcoal-muted max-w-lg">
              We're located in the heart of Victoria Island, Lagos. Walk-ins are welcome, but
              reservations are recommended for evening service and weekends.
            </p>

            {/* Address block */}
            <div className="mt-10 grid sm:grid-cols-2 gap-8">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold mb-3">
                  Address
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

              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold mb-3">
                  Contact
                </h3>
                <ul className="text-sm text-charcoal space-y-2">
                  <li>
                    <span className="text-charcoal-muted">Phone:</span>
                    <br />
                    <a href={SITE.phoneHref} className="hover:text-forest transition-colors">
                      {SITE.phone}
                    </a>
                  </li>
                  <li className="pt-2">
                    <span className="text-charcoal-muted">Email:</span>
                    <br />
                    <a href={SITE.emailHref} className="hover:text-forest transition-colors">
                      {SITE.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Opening hours */}
            <div className="mt-10">
              <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-gold mb-4">
                Opening Hours
              </h3>
              <ul className="divide-y divide-cream-dark border-y border-cream-dark">
                {SITE.openingHours.map((entry) => (
                  <li key={entry.day} className="flex justify-between py-3 text-sm">
                    <span className="text-charcoal">{entry.day}</span>
                    <span className="text-charcoal-muted font-medium">{entry.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: stylised map placeholder */}
          <div className="relative aspect-square lg:aspect-[4/5] bg-forest text-cream overflow-hidden">
            {/* Decorative grid pattern */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(197,164,109,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(197,164,109,0.4) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
              aria-hidden="true"
            />

            {/* Center marker */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="relative">
                <span className="absolute -inset-4 rounded-full border border-gold/40 animate-ping" />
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
              <p className="mt-6 font-serif text-2xl text-cream text-center px-6">
                Savour House
              </p>
              <p className="mt-2 text-sm text-cream/70 text-center px-6">
                Victoria Island, Lagos
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-gold/80">
                Fictional location
              </p>
            </div>

            {/* Corner accents */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-gold/50" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-gold/50" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-gold/50" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-gold/50" />
          </div>
        </div>
      </div>
    </section>
  );
}
