import Link from "next/link";
import { MenuItem, formatPrice, DIETARY_LABELS } from "@/lib/menu-data";

interface DishCardProps {
  item: MenuItem;
  showViewMenuLink?: boolean;
  priority?: boolean;
}

export default function DishCard({ item, showViewMenuLink = false, priority = false }: DishCardProps) {
  const hasImage = Boolean(item.image);

  return (
    <article className="group flex flex-col bg-cream-light border border-cream-dark overflow-hidden transition-all duration-500 hover:border-gold/50 hover:shadow-[0_20px_50px_-20px_rgba(23,61,50,0.25)]">
      {/* Image */}
      {hasImage && (
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.name}
            loading={priority ? "eager" : "lazy"}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {item.isSignature && (
            <span className="absolute top-4 left-4 bg-gold text-forest text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1.5">
              Signature
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-serif text-xl text-forest leading-tight">{item.name}</h3>
          <span className="font-serif text-lg text-terracotta whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>

        <p className="text-sm text-charcoal-muted leading-relaxed mb-4 flex-1">
          {item.description}
        </p>

        {/* Dietary tags */}
        {item.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {item.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase tracking-[0.14em] font-medium text-charcoal-muted border border-cream-dark px-2 py-1"
              >
                {DIETARY_LABELS[tag]}
              </span>
            ))}
          </div>
        )}

        {showViewMenuLink && (
          <Link
            href="/menu"
            className="text-sm font-medium text-forest border-b border-gold pb-0.5 self-start hover:text-gold transition-colors"
          >
            View Menu →
          </Link>
        )}

        {!item.isAvailable && (
          <span className="text-xs text-terracotta italic mt-2">Currently unavailable</span>
        )}
      </div>
    </article>
  );
}
