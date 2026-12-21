import type { MetadataRoute } from "next";
import company from "@/data/company.json";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} — Turnkey HT/LT Electrical Contracting`,
    short_name: company.shortName,
    description: company.hero.subheadline,
    start_url: "/",
    display: "standalone",
    background_color: "#0F172A",
    theme_color: "#0F172A",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
