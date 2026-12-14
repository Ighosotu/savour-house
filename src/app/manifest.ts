import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Savour House — A Taste of Africa",
    short_name: "Savour House",
    description:
      "A contemporary African restaurant celebrating the richness, diversity and creativity of African cuisine.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F0E6",
    theme_color: "#173D32",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
