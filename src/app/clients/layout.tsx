import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getClientsSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Clients & Completed Project Portfolio",
  description:
    "Track record of completed and ongoing HT/LT electrical engineering projects for Reliance, MIDC, PowerGrid, Godrej, Raymond, and commercial clients across Maharashtra.",
  path: "/clients/",
  keywords: [
    "Shivam Electrical Works clients",
    "industrial electrical projects Maharashtra",
    "MIDC electrical contractor",
    "PowerGrid substation contractor",
    "commercial showroom electrical fit-out",
  ],
});

export default function ClientsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={[
          getClientsSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Clients & Projects", path: "/clients/" },
          ]),
        ]}
      />
      {children}
    </>
  );
}
