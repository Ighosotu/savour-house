// Site-wide constants for Savour House
// All contact details are FICTIONAL — for portfolio demonstration only.

export const SITE = {
  name: "Savour House",
  tagline: "A Taste of Africa. An Experience to Remember.",
  description:
    "A contemporary African restaurant celebrating the richness, diversity and creativity of African cuisine.",

  // Fictional contact details — clearly demo content
  address: {
    line1: "12 Adeola Odeku Street",
    line2: "Victoria Island",
    city: "Lagos",
    country: "Nigeria",
    postalCode: "101233",
    full: "12 Adeola Odeku Street, Victoria Island, Lagos, Nigeria",
  },

  // Demo contact — clearly marked
  phone: "+234 700 SAVOUR  (demo)",
  phoneHref: "tel:+234700728687",
  email: "hello@savourhouse.demo",
  emailHref: "mailto:hello@savourhouse.demo",

  openingHours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday — Thursday", hours: "12:00 — 22:00" },
    { day: "Friday — Saturday", hours: "12:00 — 23:30" },
    { day: "Sunday", hours: "12:00 — 21:00" },
  ],

  social: [
    { name: "Instagram", href: "#", handle: "@savourhouse.demo" },
    { name: "Facebook", href: "#", handle: "Savour House" },
    { name: "Twitter", href: "#", handle: "@savourhouse.demo" },
  ],

  // Marks content as portfolio/demo
  isDemo: true,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/story" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const DEMO_BADGE = "Portfolio demo project — fictional restaurant";
