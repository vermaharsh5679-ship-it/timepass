import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  BUSINESS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/business";
import { SectionHeading } from "@/components/SectionHeading";
import { CopyAddressButton } from "@/components/CopyAddressButton";
import { ContactBookingForm } from "@/components/ContactBookingForm";

export const metadata: Metadata = {
  title: "Contact & Visit Us",
  description: `Visit ${BUSINESS.name} at ${BUSINESS.address.full}. Open daily 11:00 AM – 8:00 PM. Call ${BUSINESS.phoneDisplay} or ${BUSINESS.secondaryPhoneDisplay}, or book directly on WhatsApp.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <div className="bg-ivory">
      {/* Page Header */}
      <section className="border-b border-hairline bg-cream/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Civil Lines · Kanpur"
            title="Contact & Directions"
            description="We are open all 7 days from 11:00 AM to 8:00 PM, conveniently located near the Income Tax Office on VIP Road. Reach us directly on WhatsApp or phone to reserve your visit."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Verified Contact Details */}
          <div className="space-y-10 lg:col-span-5">
            {/* Address Block */}
            <div className="border-b border-hairline pb-8">
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-champagne-dark uppercase">
                <MapPin className="h-4 w-4" strokeWidth={1.6} />
                Studio Address
              </div>
              <p className="mt-4 font-serif text-2xl font-light leading-snug text-espresso">
                {BUSINESS.address.line1}
                <br />
                {BUSINESS.address.line2}
                <br />
                {BUSINESS.address.city}, {BUSINESS.address.state}{" "}
                {BUSINESS.address.pincode}
              </p>
              <p className="mt-2 text-xs text-taupe">
                Plus Code: {BUSINESS.address.plusCode}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <CopyAddressButton address={BUSINESS.address.full} />
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-espresso bg-espresso px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-champagne-dark hover:border-champagne-dark"
                >
                  Directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Phone & WhatsApp Block */}
            <div className="border-b border-hairline pb-8">
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-champagne-dark uppercase">
                <Phone className="h-4 w-4" strokeWidth={1.6} />
                Phone & WhatsApp
              </div>
              <div className="mt-4 space-y-2.5">
                <div className="flex flex-col gap-1.5">
                  {BUSINESS.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="inline-flex items-center gap-2 font-serif text-3xl font-light text-espresso transition-colors hover:text-champagne-dark"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-whatsapp px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-whatsapp-hover"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
              <p className="mt-3 text-xs text-taupe-light">
                Note: Confirm active WhatsApp number in{" "}
                <code className="bg-cream px-1 py-0.5 text-[11px] text-espresso">
                  src/data/business.ts
                </code>{" "}
                if different from the studio phone number.
              </p>
            </div>

            {/* Hours Block */}
            <div className="border-b border-hairline pb-8">
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-champagne-dark uppercase">
                <Clock className="h-4 w-4" strokeWidth={1.6} />
                Opening Hours
              </div>
              <dl className="mt-4 divide-y divide-hairline/70 text-sm">
                {BUSINESS.hours.schedule.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between py-2"
                  >
                    <dt className="text-taupe">{row.day}</dt>
                    <dd className="font-medium text-espresso">{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-taupe-light">
                {BUSINESS.hours.holidayNote}
              </p>
            </div>

            {/* Payment & Socials */}
            <div>
              <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-champagne-dark uppercase">
                <CreditCard className="h-4 w-4" strokeWidth={1.6} />
                Payments & Profiles
              </div>
              <p className="mt-3 text-sm text-taupe">
                Accepted payment modes:{" "}
                <strong className="font-medium text-espresso">
                  {BUSINESS.paymentModes.join(" & ")}
                </strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <a
                  href={BUSINESS.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline px-3.5 py-2 text-espresso transition-colors hover:border-champagne"
                >
                  Instagram ({BUSINESS.socials.instagramHandle}) ↗
                </a>
                <a
                  href={BUSINESS.maps.placeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline px-3.5 py-2 text-espresso transition-colors hover:border-champagne"
                >
                  Google Business Profile ↗
                </a>
                <a
                  href={BUSINESS.ratings.justdial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline px-3.5 py-2 text-espresso transition-colors hover:border-champagne"
                >
                  Justdial Listing ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive WhatsApp Booking Composer */}
          <div className="lg:col-span-7">
            <ContactBookingForm />
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-16 border border-hairline bg-cream/40 p-2 sm:p-3">
          <div className="relative h-[380px] w-full overflow-hidden bg-cream sm:h-[440px]">
            <iframe
              title={`Google Map location for ${BUSINESS.name}`}
              src={BUSINESS.maps.embedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="flex flex-col items-start justify-between gap-3 px-4 py-4 text-xs text-taupe sm:flex-row sm:items-center">
            <span>{BUSINESS.address.full}</span>
            <a
              href={BUSINESS.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[11px] font-medium tracking-[0.18em] text-espresso uppercase hover:text-champagne-dark"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
