import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";
import { PackagesShowcase } from "@/components/PackagesShowcase";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Bridal Makeup & Special Packages",
  description: `Bridal makeup collections, engagement packages, party & reception makeup, and beauty combos at ${BUSINESS.name}, Civil Lines, Kanpur.`,
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline bg-cream/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Occasions & Combos"
            title="Special Packages"
            description="Thoughtfully structured collections for brides, engagements, receptions, festive gatherings, and regular self-care. Package prices and exact inclusions can be confirmed via WhatsApp."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <PackagesShowcase />
      </section>
    </div>
  );
}
