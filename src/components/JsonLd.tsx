import { BUSINESS } from "@/data/business";

/**
 * LocalBusiness / BeautySalon JSON-LD structured data.
 * Contains ONLY verified business information from Google & Justdial.
 */
export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
    telephone: "+91-79827-21722",
    contactPoint: BUSINESS.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: `+91${phone.display}`,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    })),
    foundingDate: String(BUSINESS.establishedYear),
    founder: {
      "@type": "Person",
      name: BUSINESS.owner.name,
      jobTitle: BUSINESS.owner.role,
    },
    description:
      "Be Beautiful Make Up Studio in Civil Lines, Kanpur — VLCC-trained bridal makeup artistry, skincare, facials, hair colour, hair treatments, manicure, pedicure, and home bridal services.",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}`,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.address.geo.lat,
      longitude: BUSINESS.address.geo.lng,
    },
    hasMap: BUSINESS.maps.placeUrl,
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
          "Sunday",
        ],
        opens: "11:00",
        closes: "20:00",
      },
    ],
    paymentAccepted: BUSINESS.paymentModes.join(", "),
    currenciesAccepted: "INR",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.ratings.google.score,
      reviewCount: BUSINESS.ratings.google.count,
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: [
      BUSINESS.maps.placeUrl,
      BUSINESS.ratings.justdial.url,
      BUSINESS.socials.instagramUrl,
    ].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
