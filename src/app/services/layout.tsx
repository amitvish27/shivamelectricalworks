import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getServicesSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Services, Panels & Interactive BOQ Catalog",
  description:
    "Explore 18 turnkey HT/LT electrical services, custom 16 SWG CRCA PCC, MCC, APFC, VFD & AMF control panels, DG installations, and build your project BOQ online.",
  path: "/services/",
  keywords: [
    "HT substation erection",
    "LT distribution transformer installation",
    "PCC panel manufacturer Mumbai Thane",
    "MCC APFC VFD AMF control panels",
    "DG set commissioning Maharashtra",
    "electrical BOQ builder",
    "maintenance free earthing",
  ],
  ogImage: {
    url: "/images/gallery/apfc-capacitor-bank-panel.webp",
    width: 1024,
    height: 686,
    alt: "Custom 40 kVAR APFC & Control Panel Fabrication — Shivam Electrical Works",
  },
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          getServicesSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services & Panels", path: "/services/" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
