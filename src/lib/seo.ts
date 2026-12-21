import type { Metadata } from "next";
import company from "@/data/company.json";
import catalogData from "@/data/catalog.json";
import clientsData from "@/data/clients.json";
import galleryData from "@/data/gallery.json";

export const SITE_URL = `https://${company.domain}`;
export const SITE_NAME = company.name;
export const DEFAULT_OG_IMAGE = {
  url: "/images/gallery/main-lt-pcc-switchgear-room.webp",
  width: 1024,
  height: 686,
  alt: "Shivam Electrical Works — Turnkey HT/LT Power Distribution & Control Panels",
};
export const LOGO_OG_IMAGE = {
  url: "/images/logo.png",
  width: 709,
  height: 352,
  alt: "Shivam Electrical Works Official Logo",
};

interface PageMetadataInput {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: fullUrl,
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      images: [ogImage, LOGO_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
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
}

export const HOME_FAQS = [
  {
    question: "What electrical contracting services does Shivam Electrical Works provide?",
    answer:
      "We execute turnkey HT/LT electrical installations up to 33 kV / 132 kV, indoor and outdoor substations, overhead transmission lines, distribution transformers, armoured power cabling, bus ducts, custom-fabricated control panels (PCC, MCC, APFC, VFD, PLC, AMF/ATS), captive DG set commissioning, lightning and surge protection, maintenance-free earthing, and preventive/breakdown AMC.",
  },
  {
    question: "Which regions and industrial zones do you serve?",
    answer:
      "Headquartered in MIDC Ambernath East, Maharashtra, our engineering and site teams actively serve Mumbai, Thane, Navi Mumbai, Palghar, and MIDC industrial hubs across Maharashtra as well as Pan-India turnkey assignments.",
  },
  {
    question: "Do you handle Chief Electrical Inspectorate and utility approvals?",
    answer:
      "Yes. Our statutory liaisoning team manages end-to-end coordination with state electricity utilities and the Chief Electrical Inspectorate (CEI)—including drawing approvals, inspection testing, safety certificates, and power release.",
  },
  {
    question: "What build standards do your custom electrical control panels follow?",
    answer:
      "Our PCC, MCC, APFC, VFD, and AMF/ATS panels are fabricated from 16 SWG CRCA dust- and vermin-proof steel enclosures with multi-tank pre-treatment, double gasketing, colour-coded copper/aluminium busbars, calibrated switchgear, and pre-commissioning IS-compliant testing.",
  },
  {
    question: "How quickly can I receive a BOQ estimate or commercial quotation?",
    answer:
      "You can build an interactive BOQ on our Services page or submit your Single Line Diagram (SLD) and scope via our Contact page or WhatsApp desk. Our engineering team targets an initial commercial response within 24 hours.",
  },
];

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ElectricalContractor", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo.png`,
      width: 709,
      height: 352,
    },
    image: `${SITE_URL}/images/gallery/main-lt-pcc-switchgear-room.webp`,
    description: company.hero.subheadline,
    foundingDate: company.foundingYear,
    taxID: company.gstin,
    telephone: "+91-89762-81114",
    email: company.contact.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.contact.registeredOffice,
      addressLocality: "Ambernath",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Thane" },
      { "@type": "City", name: "Navi Mumbai" },
      { "@type": "City", name: "Palghar" },
      { "@type": "City", name: "Ambernath" },
      { "@type": "State", name: "Maharashtra" },
      { "@type": "Country", name: "India" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    founder: {
      "@type": "Person",
      name: company.about.director.name,
      jobTitle: company.about.director.designation,
      image: `${SITE_URL}${company.about.director.image}`,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-89762-81114",
      email: company.contact.email,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
    knowsAbout: [
      "HT Substation Erection",
      "LT Power Distribution",
      "PCC MCC APFC VFD AMF Control Panels",
      "DG Set Commissioning",
      "Chief Electrical Inspectorate Liaisoning",
      "Industrial Earthing and Lightning Protection",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: company.name,
    description: company.hero.subheadline,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getServicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/#service`,
    name: "Turnkey HT/LT Electrical Contracting & Custom Control Panel Manufacturing",
    serviceType: "Electrical Contracting & Control Panel Fabrication",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: company.serviceHubs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "HT/LT Electrical & Control Panel BOQ Catalog",
      itemListElement: catalogData.items.map((item, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.spec,
          category: item.category,
          url: `${SITE_URL}/services/#${item.id}`,
        },
      })),
    },
  };
}

export function getGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE_URL}/gallery/#gallery`,
    name: "Shivam Electrical Works Project Workmanship Gallery",
    description: galleryData.intro,
    url: `${SITE_URL}/gallery/`,
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    associatedMedia: galleryData.items.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      caption: item.caption,
      contentLocation: item.location,
      contentUrl: `${SITE_URL}${item.image}`,
      thumbnailUrl: `${SITE_URL}${item.image}`,
      encodingFormat: "image/webp",
      width: 1024,
      height: item.id === "gal-11" ? 774 : 686,
    })),
  };
}

export function getClientsSchema() {
  const allProjects = [
    ...clientsData.completedProjects.map((p) => ({
      ...p,
      status: "Completed",
    })),
    ...clientsData.ongoingProjects.map((p) => ({
      ...p,
      status: "Ongoing",
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/clients/#collection`,
    name: "Clients & Electrical Engineering Project Portfolio",
    description: clientsData.intro,
    url: `${SITE_URL}/clients/`,
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${project.client} — ${project.scope} (${project.location}, ${project.status})`,
      })),
    },
  };
}

export function getAboutSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about/#about`,
    url: `${SITE_URL}/about/`,
    name: `About ${company.name} & Safety Credentials`,
    description: company.about.snapshot,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getContactSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact/#contact`,
    url: `${SITE_URL}/contact/`,
    name: `Contact ${company.name} Commercial Desk & RFQ`,
    description:
      "Initiate project RFQs, request site assessments, or discuss custom control panel fabrication directly with our engineering team.",
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getFaqSchema(
  faqs: Array<{ question: string; answer: string }> = HOME_FAQS
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
