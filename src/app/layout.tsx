import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BoqCartProvider } from "@/context/BoqCartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BoqCartDrawer from "@/components/rfq/BoqCartDrawer";
import FloatingBoqButton from "@/components/rfq/FloatingBoqButton";
import JsonLd from "@/components/seo/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  LOGO_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  getOrganizationSchema,
  getWebSiteSchema,
} from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Turnkey HT/LT Electrical Contracting & Panels`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Government-licensed electrical contractor delivering turnkey HT/LT installations, custom control panels (PCC, MCC, APFC, VFD, AMF), DG sets, and statutory clearances across Mumbai, Thane, Navi Mumbai, and Pan-India.",
  keywords: [
    "electrical contractor",
    "turnkey HT LT works",
    "control panels",
    "PCC MCC panel manufacturer",
    "APFC VFD AMF panel",
    "substation installation",
    "electrical contractor Mumbai",
    "electrical contractor Thane",
    "electrical contractor Ambernath MIDC",
    "electrical contractor Navi Mumbai",
    "statutory electrical approval",
    "Chief Electrical Inspectorate liaisoning",
    "Shivam Electrical Works",
  ],
  authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Electrical Engineering & Contracting",
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    title: `${SITE_NAME} | Turnkey HT/LT Electrical Contracting & Panels`,
    description:
      "Government-licensed electrical contractor delivering turnkey HT/LT installations, custom control panels, DG sets, and statutory clearances across Maharashtra & Pan-India.",
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE, LOGO_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Turnkey HT/LT Electrical Contracting & Panels`,
    description:
      "Government-licensed electrical contractor delivering turnkey HT/LT installations, custom control panels, DG sets, and statutory clearances.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />
        <BoqCartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BoqCartDrawer />
          <FloatingBoqButton />
        </BoqCartProvider>
      </body>
    </html>
  );
}
