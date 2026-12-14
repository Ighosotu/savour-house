import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { images } from "@/lib/images";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_URL = "https://savour-house.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Savour House — A Taste of Africa. An Experience to Remember.",
    template: "%s · Savour House",
  },
  description:
    "Savour House is a contemporary African restaurant celebrating the richness, diversity and creativity of African cuisine. Reserve your table for an unforgettable dining experience.",
  keywords: [
    "African restaurant",
    "Nigerian cuisine",
    "jollof rice",
    "suya",
    "Lagos restaurant",
    "contemporary African dining",
    "Savour House",
  ],
  authors: [{ name: "Savour House" }],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Savour House — A Taste of Africa",
    description:
      "A contemporary African restaurant celebrating the richness, diversity and creativity of African cuisine.",
    type: "website",
    locale: "en_NG",
    siteName: "Savour House",
    url: SITE_URL,
    images: [
      {
        url: images.heroJollof.primary,
        width: 1200,
        height: 630,
        alt: "A beautifully plated Nigerian jollof rice dish at Savour House",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Savour House — A Taste of Africa",
    description:
      "A contemporary African restaurant celebrating the richness of African cuisine.",
    images: [images.heroJollof.primary],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
