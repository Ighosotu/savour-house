import Link from "next/link";
import { images } from "@/lib/images";

export default function ReservationCTA() {
  return (
    <section className="relative py-32 lg:py-44 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images.tableSetting.primary}
          alt="An elegant African dining table set for guests at Savour House"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-forest-dark/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
        <div className="eyebrow text-gold mb-6">Reservations</div>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-[4.5rem] leading-[1.05] font-medium text-cream tracking-tight max-w-3xl mx-auto">
          Your Table
          <br />
          <span className="text-gold italic font-normal">Is Waiting.</span>
        </h2>

        <p className="mt-8 text-base sm:text-lg lg:text-xl text-cream/85 max-w-xl mx-auto leading-relaxed">
          Join us for an unforgettable African dining experience. Reserve your table in minutes —
          we'll take care of the rest.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link href="/reservations" className="btn-gold">
            Reserve Your Table
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>

        <p className="mt-10 text-xs text-cream/50 max-w-md mx-auto">
          Reservation requests are portfolio demonstration submissions. No actual booking will be
          confirmed.
        </p>
      </div>
    </section>
  );
}
