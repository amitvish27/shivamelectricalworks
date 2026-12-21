import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getGallerySchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Project Workmanship Gallery",
  description:
    "View photographs of our on-site HT/LT switchgear rooms, 40 kVAR APFC panels, ATS changeover boards, deep borewell earthing, and commercial lighting installations.",
  path: "/gallery/",
  keywords: [
    "electrical panel photos",
    "LT PCC switchgear room",
    "APFC capacitor bank panel",
    "ATS changeover panel wiring",
    "earthing borewell drilling",
    "commercial showroom lighting Maharashtra",
  ],
  ogImage: {
    url: "/images/gallery/main-lt-pcc-switchgear-room.webp",
    width: 1024,
    height: 686,
    alt: "Main LT PCC & Switchgear Room Installation — Shivam Electrical Works",
  },
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          getGallerySchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Project Gallery", path: "/gallery/" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
