// Mock menu data for Savour House
// All prices are FICTIONAL demonstration prices in Nigerian Naira (₦).

import { images } from "./images";

export type DietaryTag = "vegetarian" | "spicy" | "contains-nuts" | "contains-gluten" | "contains-dairy" | "pescatarian";

export type MenuCategory =
  | "starters"
  | "nigerian-classics"
  | "west-african"
  | "grills"
  | "desserts"
  | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number; // in NGN
  image?: string;
  dietaryTags: DietaryTag[];
  isAvailable: boolean;
  isSignature?: boolean;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string; description: string }[] = [
  { id: "starters", label: "Starters", description: "Small bites to begin your journey" },
  { id: "nigerian-classics", label: "Nigerian Classics", description: "Time-honoured favourites from home" },
  { id: "west-african", label: "West African Favourites", description: "Regional treasures from across West Africa" },
  { id: "grills", label: "Grills & Platters", description: "Fire-kissed, boldly spiced" },
  { id: "desserts", label: "Desserts", description: "Sweet finishes with an African soul" },
  { id: "drinks", label: "Drinks", description: "Refreshing traditional beverages" },
];

export const MENU_ITEMS: MenuItem[] = [
  // ============ STARTERS ============
  {
    id: "puff-puff",
    name: "Puff Puff",
    description: "Golden, fluffy fried dough balls dusted with sugar. A beloved West African street treat.",
    category: "starters",
    price: 3500,
    image: images.dishPuffPuff.primary,
    dietaryTags: ["contains-gluten", "contains-dairy"],
    isAvailable: true,
  },
  {
    id: "akara",
    name: "Akara",
    description: "Crispy bean cakes made from peeled black-eyed peas, lightly spiced and deep-fried.",
    category: "starters",
    price: 4000,
    image: images.dishAkara.primary,
    dietaryTags: ["vegetarian", "contains-gluten"],
    isAvailable: true,
  },
  {
    id: "pepper-soup",
    name: "Pepper Soup",
    description: "Aromatic, light broth with catfish, fragrant herbs and traditional spices.",
    category: "starters",
    price: 7500,
    image: images.dishPepperSoup.primary,
    dietaryTags: ["spicy", "pescatarian"],
    isAvailable: true,
  },
  {
    id: "plantain-chips",
    name: "Plantain Chips",
    description: "Thinly sliced ripe plantain, crisply fried and lightly salted.",
    category: "starters",
    price: 3000,
    dietaryTags: ["vegetarian"],
    isAvailable: true,
  },

  // ============ NIGERIAN CLASSICS ============
  {
    id: "jollof-rice",
    name: "Nigerian Jollof Rice",
    description: "Rich, smoky tomato-infused rice served with perfectly grilled chicken.",
    category: "nigerian-classics",
    price: 12500,
    image: images.dishJollof.primary,
    dietaryTags: ["contains-gluten"],
    isAvailable: true,
    isSignature: true,
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    description: "Fragrant rice tossed with vegetables, liver and prawns in a classic Nigerian style.",
    category: "nigerian-classics",
    price: 11000,
    image: images.dishFriedRice.primary,
    dietaryTags: ["contains-gluten", "pescatarian"],
    isAvailable: true,
  },
  {
    id: "ofada-rice-ayamase",
    name: "Ofada Rice & Ayamase",
    description: "Local Ofada rice paired with a rich, traditional green pepper sauce and assorted meats.",
    category: "nigerian-classics",
    price: 13500,
    image: images.dishOfada.primary,
    dietaryTags: ["spicy"],
    isAvailable: true,
    isSignature: true,
  },
  {
    id: "egusi-pounded-yam",
    name: "Egusi Soup & Pounded Yam",
    description: "Ground melon seeds, leafy greens and carefully seasoned protein, served with smooth pounded yam.",
    category: "nigerian-classics",
    price: 14000,
    image: images.dishEgusi.primary,
    dietaryTags: ["contains-nuts"],
    isAvailable: true,
    isSignature: true,
  },
  {
    id: "efo-riro",
    name: "Efo Riro",
    description: "Rich spinach stew with locust beans, palm oil and assorted protein, served with swallow of choice.",
    category: "nigerian-classics",
    price: 12000,
    image: images.dishEfoRiro.primary,
    dietaryTags: ["spicy"],
    isAvailable: true,
  },
  {
    id: "banga-starch",
    name: "Banga Soup & Starch",
    description: "Creamy palm fruit soup from the Niger Delta, served with smooth starch.",
    category: "nigerian-classics",
    price: 13000,
    image: images.dishBanga.primary,
    dietaryTags: ["spicy"],
    isAvailable: true,
  },

  // ============ WEST AFRICAN FAVOURITES ============
  {
    id: "ghanaian-waakye",
    name: "Ghanaian Waakye",
    description: "Rice and beans cooked with sorghum leaves, served with traditional accompaniments and rich sauces.",
    category: "west-african",
    price: 11500,
    image: images.dishWaakye.primary,
    dietaryTags: ["spicy"],
    isAvailable: true,
    isSignature: true,
  },
  {
    id: "banku-tilapia",
    name: "Ghanaian Banku & Tilapia",
    description: "Fermented corn and cassava dough served with grilled tilapia and pepper sauce.",
    category: "west-african",
    price: 14000,
    image: images.dishBanku.primary,
    dietaryTags: ["spicy", "pescatarian"],
    isAvailable: true,
  },
  {
    id: "chicken-yassa",
    name: "Senegalese Chicken Yassa",
    description: "Tangy chicken braised with caramelised onions, mustard and citrus, served over rice.",
    category: "west-african",
    price: 12500,
    image: images.dishYassa.primary,
    dietaryTags: ["contains-dairy"],
    isAvailable: true,
  },
  {
    id: "attieke-grilled-fish",
    name: "Ivorian Attiéké & Grilled Fish",
    description: "Fluffy couscous of cassava served with grilled fish and fresh vegetables.",
    category: "west-african",
    price: 13000,
    dietaryTags: ["pescatarian"],
    isAvailable: true,
  },

  // ============ GRILLS & PLATTERS ============
  {
    id: "beef-suya",
    name: "Beef Suya",
    description: "Spiced grilled beef skewers with yaji pepper, served with onions, tomatoes and fresh pepper.",
    category: "grills",
    price: 9500,
    image: images.dishSuya.primary,
    dietaryTags: ["spicy", "contains-nuts"],
    isAvailable: true,
    isSignature: true,
  },
  {
    id: "chicken-suya",
    name: "Chicken Suya",
    description: "Tender chicken skewers coated in traditional suya spice, grilled over open flame.",
    category: "grills",
    price: 9000,
    dietaryTags: ["spicy", "contains-nuts"],
    isAvailable: true,
  },
  {
    id: "grilled-tilapia",
    name: "Grilled Tilapia",
    description: "Freshly grilled fish seasoned with African spices and served with colourful sides.",
    category: "grills",
    price: 15000,
    image: images.dishTilapia.primary,
    dietaryTags: ["spicy", "pescatarian"],
    isAvailable: true,
    isSignature: true,
  },
  {
    id: "grilled-turkey",
    name: "Grilled Turkey",
    description: "Marinated turkey cuts grilled to smoky perfection with house suya spice.",
    category: "grills",
    price: 11000,
    dietaryTags: ["spicy", "contains-nuts"],
    isAvailable: true,
  },
  {
    id: "mixed-grill-platter",
    name: "Mixed Grill Platter",
    description: "A generous platter of beef suya, chicken suya, grilled turkey and tilapia, served to share.",
    category: "grills",
    price: 28000,
    dietaryTags: ["spicy", "contains-nuts", "pescatarian"],
    isAvailable: true,
  },

  // ============ DESSERTS ============
  {
    id: "chin-chin-parfait",
    name: "Chin Chin Parfait",
    description: "Crunchy fried chin chin layered with cream and tropical fruit compote.",
    category: "desserts",
    price: 5500,
    dietaryTags: ["contains-gluten", "contains-dairy"],
    isAvailable: true,
  },
  {
    id: "coconut-cake",
    name: "Coconut Cake",
    description: "Moist sponge layered with coconut cream and topped with toasted coconut.",
    category: "desserts",
    price: 6000,
    dietaryTags: ["contains-gluten", "contains-dairy", "contains-nuts"],
    isAvailable: true,
  },
  {
    id: "puff-puff-chocolate",
    name: "Puff Puff & Chocolate Sauce",
    description: "Warm puff puff served with rich dark chocolate and a sprinkle of sea salt.",
    category: "desserts",
    price: 5000,
    dietaryTags: ["contains-gluten", "contains-dairy"],
    isAvailable: true,
  },

  // ============ DRINKS ============
  {
    id: "zobo",
    name: "Zobo",
    description: "Hibiscus infusion chilled with ginger, cloves and a hint of pineapple.",
    category: "drinks",
    price: 3000,
    image: images.dishZobo.primary,
    dietaryTags: ["vegetarian"],
    isAvailable: true,
  },
  {
    id: "chapman",
    name: "Chapman",
    description: "Nigeria's iconic non-alcoholic cocktail with citrus, grenadine and bitters.",
    category: "drinks",
    price: 4500,
    image: images.dishChapman.primary,
    dietaryTags: ["vegetarian"],
    isAvailable: true,
  },
  {
    id: "pineapple-juice",
    name: "Fresh Pineapple Juice",
    description: "Cold-pressed ripe pineapple, nothing added.",
    category: "drinks",
    price: 3500,
    dietaryTags: ["vegetarian"],
    isAvailable: true,
  },
  {
    id: "ginger-drink",
    name: "Ginger Drink",
    description: "Spicy, refreshing ginger infusion, lightly sweetened.",
    category: "drinks",
    price: 3000,
    dietaryTags: ["vegetarian"],
    isAvailable: true,
  },
  {
    id: "palm-wine",
    name: "Palm Wine",
    description: "Traditional palm sap, lightly fermented and served chilled.",
    category: "drinks",
    price: 5000,
    dietaryTags: ["vegetarian"],
    isAvailable: true,
  },
];

// Helper to format NGN prices
export function formatPrice(price: number): string {
  return `₦${price.toLocaleString("en-NG")}`;
}

// Dietary tag labels
export const DIETARY_LABELS: Record<DietaryTag, string> = {
  vegetarian: "Vegetarian",
  spicy: "Spicy",
  "contains-nuts": "Contains Nuts",
  "contains-gluten": "Contains Gluten",
  "contains-dairy": "Contains Dairy",
  pescatarian: "Pescatarian",
};
