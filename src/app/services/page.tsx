import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Services & Treatments",
  description: `Explore bridal makeup, L'Oreal & Matrix hair colour, mehndi application, Nanoplastia, straightening, rebonding, smoothening, hair spa, hair flex, facial, cleanup, waxing, manicure, pedicure, threading & massage at ${BUSINESS.name} in Civil Lines, Kanpur. Price on request via WhatsApp.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-ivory">
      {/* Editorial Page Header */}
      <section className="border-b border-hairline bg-cream/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Complete Menu"
            title="Beauty, Hair & Bridal Services"
            description="Every appointment begins with careful consultation so treatments suit your skin, hair texture, and occasion. Tap Book Now on any service to enquire directly on WhatsApp."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <ServicesCatalog />
      </section>
    </div>
  );
}
