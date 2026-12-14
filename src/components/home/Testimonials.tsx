import SectionHeading from "@/components/ui/SectionHeading";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The jollof at Savour House is the closest I've come to my grandmother's kitchen. Bold, smoky, and somehow elevated without losing its soul.",
    name: "Adaeze N.",
    role: "Illustrative portfolio review",
    initials: "AN",
  },
  {
    quote:
      "We hosted our anniversary dinner here and the team made it unforgettable. The suya platter alone is worth the trip across town.",
    name: "Tunde & Folake",
    role: "Illustrative portfolio review",
    initials: "TF",
  },
  {
    quote:
      "Easily the most thoughtful contemporary African menu I've seen in Lagos. Every plate looks like it was styled for a magazine.",
    name: "Kofi M.",
    role: "Illustrative portfolio review",
    initials: "KM",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-cream-dark py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              Experiences Worth <span className="italic text-terracotta">Sharing.</span>
            </>
          }
          subtitle="Sample testimonials shown below are illustrative portfolio content crafted for this concept project — not verified customer reviews."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="bg-cream-light p-8 lg:p-10 flex flex-col border-t-2 border-gold relative"
            >
              {/* Quote mark */}
              <span
                className="font-serif text-7xl leading-none text-gold/30 absolute top-4 right-6 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <blockquote className="font-serif text-lg lg:text-xl italic leading-relaxed text-forest flex-1">
                {t.quote}
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4">
                {/* Initials avatar */}
                <div className="w-12 h-12 rounded-full bg-forest text-cream flex items-center justify-center font-serif text-sm font-semibold tracking-wide flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-medium text-forest text-sm">{t.name}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-charcoal-muted mt-0.5">
                    {t.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-charcoal-muted max-w-xl mx-auto">
          The testimonials above are fictional and provided for portfolio demonstration only. They
          do not represent real customer reviews.
        </p>
      </div>
    </section>
  );
}
