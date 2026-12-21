import type { MetadataRoute } from "next";
import company from "@/data/company.json";
import galleryData from "@/data/gallery.json";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routeConfigs: Array<{
    path: string;
    changeFrequency: "weekly" | "monthly" | "yearly";
    priority: number;
    images?: string[];
  }> = [
    {
      path: "/",
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/images/logo.png`,
        ...galleryData.items.slice(0, 3).map((item) => `${SITE_URL}${item.image}`),
      ],
    },
    {
      path: "/services/",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${SITE_URL}/images/gallery/main-lt-pcc-switchgear-room.webp`,
        `${SITE_URL}/images/gallery/apfc-capacitor-bank-panel.webp`,
      ],
    },
    {
      path: "/contact/",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      path: "/about/",
      changeFrequency: "monthly",
      priority: 0.8,
      images: company.about.director.image
        ? [`${SITE_URL}${company.about.director.image}`]
        : undefined,
    },
    {
      path: "/clients/",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/gallery/",
      changeFrequency: "monthly",
      priority: 0.8,
      images: galleryData.items.map((item) => `${SITE_URL}${item.image}`),
    },
    {
      path: "/privacy/",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      path: "/terms/",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return routeConfigs.map(({ path, changeFrequency, priority, images }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images && images.length > 0 ? { images } : {}),
  }));
}
