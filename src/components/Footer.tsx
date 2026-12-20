import Link from "next/link";
import { MapPin, MessageCircle, Phone, Star, ArrowUpRight } from "lucide-react";
import {
  BUSINESS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/business";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services Menu" },
  { href: "/packages", label: "Bridal & Packages" },
  { href: "/gallery", label: "Portfolio Gallery" },
  { href: "/about", label: "About Anju Verma" },
  { href: "/contact", label: "Contact & Directions" },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.general);

  return (
    <footer className="bg-obsidian text-sand/85">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 border-b border-ivory/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <span className="flex h-11 w-11 items-center justify-center border border-champagne-light/50 font-serif text-lg tracking-[0.12em] text-ivory">
                {BUSINESS.monogram}
              </span>
              <div className="leading-none">
                <span className="block font-serif text-2xl font-normal tracking-[0.03em] text-ivory">
                  {BUSINESS.shortName}
                </span>
                <span className="mt-1 block text-[10px] tracking-[0.26em] text-champagne-light uppercase">
                  Make Up Studio
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-sand/70">
              An established beauty salon & bridal makeup studio in Civil Lines,
              Kanpur — led by VLCC-trained artist {BUSINESS.owner.name} since{" "}
              {BUSINESS.establishedYear}.
            </p>

            {/* Verified Rating Strip */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.ratings.google.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ivory/15 px-3 py-1.5 text-[11px] tracking-[0.12em] text-ivory/90 uppercase transition-colors hover:border-champagne-light/60"
              >
                <Star className="h-3 w-3 fill-champagne-light text-champagne-light" />
                {BUSINESS.ratings.google.score} Google ({BUSINESS.ratings.google.count})
              </a>
              <a
                href={BUSINESS.ratings.justdial.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ivory/15 px-3 py-1.5 text-[11px] tracking-[0.12em] text-ivory/90 uppercase transition-colors hover:border-champagne-light/60"
              >
                <Star className="h-3 w-3 fill-champagne-light text-champagne-light" />
                {BUSINESS.ratings.justdial.score} Justdial ({BUSINESS.ratings.justdial.count})
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 lg:pl-6">
            <p className="text-[11px] font-medium tracking-[0.22em] text-champagne-light uppercase">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sand/75 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.22em] text-champagne-light uppercase">
              Visit & Appointments
            </p>

            <div className="mt-5 space-y-4 text-sm text-sand/80">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light"
                  strokeWidth={1.5}
                />
                <p className="leading-relaxed">
                  {BUSINESS.address.full}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {BUSINESS.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="inline-flex items-center gap-2 text-ivory transition-colors hover:text-champagne-light"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-champagne-light"
                      strokeWidth={1.5}
                    />
                    {phone.display}
                  </a>
                ))}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ivory transition-colors hover:text-champagne-light"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-champagne-light"
                    strokeWidth={1.5}
                  />
                  WhatsApp Enquiry
                </a>
              </div>

              <p className="text-xs tracking-[0.06em] text-sand/65">
                Hours: {BUSINESS.hours.summary} · Payments:{" "}
                {BUSINESS.paymentModes.join(" & ")}
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[11px] font-medium tracking-[0.18em] text-champagne-light uppercase"
                >
                  Get Directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BUSINESS.socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[11px] font-medium tracking-[0.18em] text-sand/85 uppercase hover:text-champagne-light"
                >
                  Instagram {BUSINESS.socials.instagramHandle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-sand/55 sm:flex-row sm:items-center">
          <p>
            © {BUSINESS.establishedYear}–2026 {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            Civil Lines, Kanpur, Uttar Pradesh · Est. {BUSINESS.establishedYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
