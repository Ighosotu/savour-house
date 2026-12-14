import type { Metadata } from "next";
import { images } from "@/lib/images";
import { SITE } from "@/lib/site";
import ReservationForm from "@/components/forms/ReservationForm";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your table at Savour House. Submit a reservation request in minutes — our team will confirm by email within 24 hours.",
  openGraph: {
    title: "Reservations · Savour House",
    description: "Reserve your table at Savour House — a contemporary African restaurant in Lagos.",
  },
};

export default function ReservationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest text-cream pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="eyebrow text-gold mb-5">Reservations</div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] font-medium tracking-tight">
              Reserve Your
              <br />
              <span className="text-gold italic font-normal">Table.</span>
            </h1>
            <p className="mt-7 text-base sm:text-lg lg:text-xl text-cream/80 max-w-2xl leading-relaxed">
              Whether it's an intimate dinner, a family gathering or a special celebration, we'd be
              honoured to host you. Submit the form below and our team will confirm your request by
              email within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Form + side info */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <div className="mb-10">
                <div className="eyebrow mb-4">Reservation Request</div>
                <h2 className="font-serif text-3xl sm:text-4xl text-forest leading-tight font-medium">
                  Tell us about your visit.
                </h2>
              </div>
              <ReservationForm />
            </div>

            {/* Side info */}
            <aside className="lg:pt-32">
              <div className="bg-forest text-cream p-8 lg:p-10">
                <h3 className="font-serif text-xl text-gold mb-5">Good to Know</h3>
                <ul className="space-y-4 text-sm text-cream/80 leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-gold flex-shrink-0">·</span>
                    <span>Reservations are <strong className="text-cream">requests</strong>, not instant bookings. We'll confirm by email within 24 hours.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gold flex-shrink-0">·</span>
                    <span>Tables are held for 15 minutes past the reservation time.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gold flex-shrink-0">·</span>
                    <span>For parties larger than 12, please contact us directly.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gold flex-shrink-0">·</span>
                    <span>Walk-ins are welcome but subject to availability.</span>
                  </li>
                </ul>

                <div className="mt-8 pt-8 border-t border-cream/15">
                  <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-3">
                    Opening Hours
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {SITE.openingHours.map((h) => (
                      <li key={h.day} className="flex justify-between text-cream/80">
                        <span>{h.day}</span>
                        <span className="text-cream">{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-8 border-t border-cream/15">
                  <h4 className="text-xs uppercase tracking-[0.22em] font-semibold text-gold mb-3">
                    Prefer to Call?
                  </h4>
                  <p className="text-sm text-cream/80">
                    {SITE.phone}
                  </p>
                  <p className="text-xs text-cream/50 mt-1">Demo number — fictional.</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Atmosphere strip */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.tableSetting.alts?.[1] ?? images.tableSetting.primary}
            alt="An elegant candlelit table setting at Savour House"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-forest-dark/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="eyebrow text-gold mb-5">A Quiet Promise</div>
          <p className="font-serif text-2xl sm:text-3xl lg:text-4xl text-cream italic leading-snug max-w-3xl mx-auto">
            "From the moment you arrive, you are a guest — not a customer. That distinction shapes
            every detail of service."
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-gold/80">
            — Savour House Philosophy
          </p>
        </div>
      </section>
    </>
  );
}
