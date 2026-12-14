"use client";

import { useState, useMemo, useEffect } from "react";
import { MenuItem, MenuCategory, MENU_CATEGORIES, DietaryTag, DIETARY_LABELS, formatPrice } from "@/lib/menu-data";

interface MenuExplorerProps {
  items: MenuItem[];
}

type FilterTag = "all" | DietaryTag;

const FILTER_OPTIONS: { id: FilterTag; label: string }[] = [
  { id: "all", label: "All Dishes" },
  { id: "vegetarian", label: "Vegetarian" },
  { id: "pescatarian", label: "Pescatarian" },
  { id: "spicy", label: "Spicy" },
];

export default function MenuExplorer({ items }: MenuExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">("all");
  const [activeFilter, setActiveFilter] = useState<FilterTag>("all");

  // Track which section is in view for sticky tab highlighting
  const [visibleCategory, setVisibleCategory] = useState<MenuCategory | "all">("all");

  // Scroll spy for category tabs
  useEffect(() => {
    if (activeCategory !== "all") return; // Only auto-update when in "all" mode

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cat = entry.target.getAttribute("data-category") as MenuCategory;
            if (cat) setVisibleCategory(cat);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    document.querySelectorAll<HTMLElement>("[data-category-section]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeCategory]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (activeFilter !== "all" && !item.dietaryTags.includes(activeFilter)) return false;
      return true;
    });
  }, [items, activeFilter]);

  const itemsByCategory = useMemo(() => {
    const map = new Map<MenuCategory, MenuItem[]>();
    for (const cat of MENU_CATEGORIES) {
      map.set(cat.id, filteredItems.filter((i) => i.category === cat.id));
    }
    return map;
  }, [filteredItems]);

  const handleCategoryClick = (cat: MenuCategory | "all") => {
    setActiveCategory(cat);
    if (cat === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.getElementById(`category-${cat}`);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <div>
      {/* Filter pills */}
      <div className="bg-cream-light border-y border-cream-dark sticky top-16 lg:top-[72px] z-30 backdrop-blur-sm">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-4">
          <div className="flex flex-wrap items-center gap-2 justify-between">
            {/* Dietary filters */}
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.map((opt) => {
                const active = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setActiveFilter(opt.id)}
                    className={`text-[11px] uppercase tracking-[0.14em] font-medium px-3 py-2 border transition-all ${
                      active
                        ? "bg-forest text-cream border-forest"
                        : "bg-transparent text-charcoal-muted border-cream-dark hover:border-forest hover:text-forest"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-charcoal-muted hidden sm:block">
              {filteredItems.length} dishes
            </p>
          </div>
        </div>
      </div>

      {/* Category tabs (desktop sticky) */}
      <div className="bg-cream border-b border-cream-dark">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="flex gap-1 overflow-x-auto scrollbar-none -mb-px py-2">
            <button
              onClick={() => handleCategoryClick("all")}
              className={`px-4 py-3 text-xs uppercase tracking-[0.14em] font-medium whitespace-nowrap border-b-2 transition-colors ${
                visibleCategory === "all" && activeCategory === "all"
                  ? "border-gold text-forest"
                  : "border-transparent text-charcoal-muted hover:text-forest"
              }`}
            >
              All
            </button>
            {MENU_CATEGORIES.map((cat) => {
              const active = visibleCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`px-4 py-3 text-xs uppercase tracking-[0.14em] font-medium whitespace-nowrap border-b-2 transition-colors ${
                    active
                      ? "border-gold text-forest"
                      : "border-transparent text-charcoal-muted hover:text-forest"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu sections */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        {MENU_CATEGORIES.map((cat) => {
          const catItems = itemsByCategory.get(cat.id) ?? [];
          if (catItems.length === 0) return null;

          return (
            <section
              key={cat.id}
              id={`category-${cat.id}`}
              data-category-section
              className="mb-20 last:mb-0 scroll-mt-32"
            >
              {/* Category header */}
              <div className="mb-10 max-w-2xl">
                <div className="eyebrow mb-3">{cat.description}</div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.8rem] leading-tight text-forest font-medium">
                  {cat.label}
                </h2>
                <div className="mt-4 w-12 h-px bg-gold" />
              </div>

              {/* Items grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {catItems.map((item) => (
                  <MenuRow key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="font-serif text-2xl text-forest">No dishes match this filter.</p>
            <button
              onClick={() => setActiveFilter("all")}
              className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-forest border-b border-gold pb-1 hover:text-gold"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MenuRow({ item }: { item: MenuItem }) {
  const hasImage = Boolean(item.image);

  return (
    <article className="group flex flex-col bg-cream-light border border-cream-dark overflow-hidden transition-all duration-500 hover:border-gold/50 hover:shadow-[0_20px_50px_-20px_rgba(23,61,50,0.18)]">
      {hasImage && (
        <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {item.isSignature && (
            <span className="absolute top-3 left-3 bg-gold text-forest text-[9px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1">
              Signature
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-serif text-lg text-forest leading-tight">{item.name}</h3>
          <span className="font-serif text-base text-terracotta whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>

        <p className="text-sm text-charcoal-muted leading-relaxed mb-3 flex-1">
          {item.description}
        </p>

        {item.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.dietaryTags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase tracking-[0.14em] font-medium text-charcoal-muted border border-cream-dark px-2 py-0.5"
              >
                {DIETARY_LABELS[tag]}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
