import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import company from "@/data/company.json";
import DirectRfqForm from "@/components/rfq/DirectRfqForm";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getContactSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Commercial Desk & RFQ",
  description:
    "Initiate HT/LT project RFQs, request site assessments, or discuss custom control panel fabrication directly with Shivam Electrical Works in MIDC Ambernath East.",
  path: "/contact/",
  keywords: [
    "electrical contractor contact Mumbai",
    "electrical RFQ Maharashtra",
    "Shivam Electrical Works phone number",
    "Ambernath MIDC electrical contractor",
    "control panel quotation",
  ],
});

export default function ContactPage() {
  return (
    <div>
      <JsonLd
        data={[
          getContactSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact & RFQ", path: "/contact/" },
          ]),
        ]}
      />
      <section className="bg-primary text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact & RFQ" }]} />
          <div className="font-mono text-xs text-amber-400 uppercase tracking-wider">
            Direct Commercial Desk
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-1">
            Initiate Your Project RFQ or Site Assessment
          </h1>
          <p className="text-slate-300 mt-3 max-w-3xl">
            Have a specific tender, panel specification, or turnkey requirement?
            Submit the quick enquiry form and our engineering desk will respond
            within {company.turnaroundHours} hours.
          </p>
        </div>
      </section>

      <section className="bg-techgray py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="h-10 w-20 rounded bg-white p-1 flex items-center justify-center border border-slate-200 shadow-sm">
                  <Image
                    src="/images/logo.png"
                    alt={company.name}
                    width={120}
                    height={60}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <span className="font-mono text-xs font-semibold text-copper-dark bg-amber-50 px-2 py-1 rounded border border-amber-200">
                  Direct Commercial Desk
                </span>
              </div>
              <div className="flex items-center gap-3 text-surface font-display font-bold text-lg">
                <Phone className="w-5 h-5 text-copper-dark" />
                <h2>Mobile &amp; WhatsApp Desk</h2>
              </div>
              <p className="font-mono text-lg font-bold text-primary mt-2">
                <a
                  href={`tel:+${company.contact.whatsappNumber}`}
                  className="hover:text-copper-dark transition-colors"
                >
                  {company.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {company.contact.workingHours}
              </p>
              <a
                href={`https://wa.me/${company.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white text-xs font-semibold px-4 py-2 rounded-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 text-surface font-display font-bold text-lg">
                <Mail className="w-5 h-5 text-copper-dark" />
                <h2>Official Commercial Emails</h2>
              </div>
              <div className="mt-2 space-y-1 text-sm font-mono text-primary">
                <div>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="hover:text-copper-dark underline transition-colors"
                  >
                    {company.contact.email}
                  </a>
                </div>
                {company.contact.salesEmail &&
                  company.contact.salesEmail !== company.contact.email && (
                    <div>
                      <a
                        href={`mailto:${company.contact.salesEmail}`}
                        className="hover:text-copper-dark underline transition-colors"
                      >
                        {company.contact.salesEmail}
                      </a>
                    </div>
                  )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 text-surface font-display font-bold text-lg">
                <MapPin className="w-5 h-5 text-copper-dark" />
                <h2>
                  {company.contact.workshopAddress
                    ? "Office & Fabrication Unit"
                    : "Registered Office"}
                </h2>
              </div>
              <div className="mt-2.5 space-y-3 text-sm text-slate-600">
                <div>
                  <strong className="text-primary block text-xs font-mono uppercase">
                    Registered Office
                  </strong>
                  {company.contact.registeredOffice}
                </div>
                {company.contact.workshopAddress && (
                  <div>
                    <strong className="text-primary block text-xs font-mono uppercase">
                      Workshop / Panel Unit
                    </strong>
                    {company.contact.workshopAddress}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DirectRfqForm />
          </div>
        </div>
      </section>
    </div>
  );
}
