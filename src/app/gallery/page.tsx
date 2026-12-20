import type { Metadata } from "next";
import { BUSINESS } from "@/data/business";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery & Portfolio",
  description: `Portfolio gallery for ${BUSINESS.name} in Civil Lines, Kanpur — bridal makeup, party makeup, hair styling, hair treatments, skin care, and studio ambience.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline bg-cream/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Visual Portfolio"
            title="Salon Work & Archive"
            description="Filter by category and click any frame to open the lightbox preview. Replace placeholder slots with your authentic client photographs whenever ready."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <GalleryGrid />
      </section>
    </div>
  );
}
