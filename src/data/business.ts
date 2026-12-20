/**
 * SINGLE SOURCE OF TRUTH — Business Information
 * ------------------------------------------------------------------
 * Beginner guide: Edit ONLY this file to update your salon name,
 * phone number, WhatsApp number, address, opening hours, social links,
 * or Anju Verma's About Us story across the entire website.
 *
 * Verified sources used:
 * - Google Business Profile (share.google/Hw6Y4BdULX2OOWtCq)
 * - Justdial Listing (jsdl.in/DT-35IE6QU22AQ)
 */

export const BUSINESS = {
  /** Exact business name from Google & Justdial */
  name: "Be Beautiful Make Up Studio",
  shortName: "Be Beautiful",
  monogram: "BB",
  tagline: "Bridal Artistry, Skincare & Hair Studio",

  /** Owner / Lead Makeup Artist (self-stated on Google Business Profile) */
  owner: {
    name: "Anju Verma",
    role: "Founder & Lead Makeup Artist",
    training: "Trained from VLCC",
    /**
     * To add Anju Verma's real portrait:
     * 1. Copy the photo into: public/images/real/anju-verma.jpg
     * 2. Change null below to: "/images/real/anju-verma.jpg"
     */
    portraitSrc: "/images/real/anju-verma.jpg" as string | null,
    portraitAlt: "Anju Verma, Founder and Lead Makeup Artist at Be Beautiful Make Up Studio",
    googleDescriptionQuote:
      "Hello! I'm Anju Verma, the founder of Be Beautiful Make Up Studio, located in Civil Lines. Beauty has always been my passion, and I believe that every woman deserves to feel confident, beautiful, and special.",
    storyParagraphs: [
      "Hello! I'm Anju Verma, the founder of Be Beautiful Make Up Studio, located in Civil Lines, Kanpur.",
      "Beauty has always been my passion, and I believe that every woman deserves to feel confident, beautiful, and special. Through my studio, I aim to bring out the best in every individual by enhancing their natural beauty and providing personalised beauty care.",
      "For me, it's not just about makeup or beauty treatments; it's about making every client feel comfortable, valued, and confident in their own skin.",
      "I take pride in creating a welcoming environment where beauty meets care, quality, and perfection. Whether it's everyday grooming, party makeup, bridal makeup, or a special occasion, I love being a part of your beautiful moments.",
      "Thank you for trusting me and being a part of my journey.",
    ],
    philosophy:
      "For me, it's not just about makeup or beauty treatments; it's about making every client feel comfortable, valued, and confident in their own skin.",
    personalMessage:
      "\"Thank you for trusting me and being a part of my journey.\"",
    signOff: "With love,",
  },

  /** Established year from Justdial */
  establishedYear: 2017,

  /**
   * Verified studio mobile numbers (confirmed by owner).
   * Primary WhatsApp booking links use `whatsappNumber` (country code + 10 digits, no spaces or +).
   */
  phoneDisplay: "7982721722",
  phoneHref: "tel:+917982721722",
  secondaryPhoneDisplay: "9654485164",
  secondaryPhoneHref: "tel:+919654485164",
  phones: [
    { display: "7982721722", href: "tel:+917982721722" },
    { display: "9654485164", href: "tel:+919654485164" },
  ],
  whatsappNumber: "917982721722",
  email: "", // Optional: add salon email when available

  /** Full verified address combining Google Maps & Justdial locality details */
  address: {
    line1: "No. 16/40A, Near Income Tax Office",
    line2: "VIP Road, Civil Lines",
    city: "Kanpur",
    state: "Uttar Pradesh",
    pincode: "208001",
    country: "India",
    full: "No. 16/40A, Near Income Tax Office, VIP Road, Civil Lines, Kanpur, Uttar Pradesh 208001",
    landmark: "Near Income Tax Office, VIP Road",
    plusCode: "F9F4+PF Kanpur, Uttar Pradesh",
    geo: {
      lat: 26.4743396,
      lng: 80.3561642,
    },
  },

  /** Opening hours verified across Google & Justdial (open all 7 days) */
  hours: {
    summary: "Open All 7 Days · 11:00 AM – 8:00 PM",
    short: "Daily, 11 AM – 8 PM",
    schedule: [
      { day: "Monday", time: "11:00 AM – 8:00 PM" },
      { day: "Tuesday", time: "11:00 AM – 8:00 PM" },
      { day: "Wednesday", time: "11:00 AM – 8:00 PM" },
      { day: "Thursday", time: "11:00 AM – 8:00 PM" },
      { day: "Friday", time: "11:00 AM – 8:00 PM" },
      { day: "Saturday", time: "11:00 AM – 8:00 PM" },
      { day: "Sunday", time: "11:00 AM – 8:00 PM" },
    ],
    holidayNote: "Hours may vary on major public holidays. Message us on WhatsApp to confirm.",
  },

  /** Accepted payment modes listed on Justdial */
  paymentModes: ["UPI", "Cash"],

  /** Service highlights verified on Justdial */
  highlights: ["Bridal Makeup", "Home Services Offered", "VLCC-Trained Artist"],

  /** Verified ratings from Google & Justdial */
  ratings: {
    google: {
      score: "5.0",
      count: 4,
      label: "Google Rating",
      url: "https://www.google.com/maps/place/Be+Beautiful+Make+Up+Studio/data=!4m2!3m1!1s0x0:0x2d433c94f2e2965d",
    },
    justdial: {
      score: "5.0",
      count: 16,
      label: "Justdial Rating",
      url: "https://www.justdial.com/Kanpur/Be-Beautiful-Make-Up-Studio-Near-Ito-Office-Civil-Lines/0512PX512-X512-170408151107-F2M5_BZDET",
    },
  },

  /** Google Maps links using exact coordinates & place ID */
  maps: {
    placeUrl:
      "https://www.google.com/maps/place/Be+Beautiful+Make+Up+Studio/data=!4m2!3m1!1s0x0:0x2d433c94f2e2965d",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=26.4743396,80.3561642",
    embedUrl:
      "https://maps.google.com/maps?q=26.4743396,80.3561642&z=16&output=embed",
  },

  /**
   * Social media links.
   * Official Instagram profile confirmed by owner.
   */
  socials: {
    instagramHandle: "@bbmakeup6529",
    instagramUrl: "https://www.instagram.com/bbmakeup6529/",
    facebookName: "Be Beautiful makeup studio | Kanpur",
    facebookUrl: "", // Paste full Facebook URL here when ready
  },

  /** Replace with your live domain once deployed (used for SEO metadata & sitemap) */
  siteUrl: "https://bebeautifulmakeupstudio.in",
} as const;

/**
 * Generates a clean WhatsApp click-to-chat URL with a pre-filled message.
 * Works on both mobile WhatsApp app and desktop WhatsApp Web.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Hello, I found the Be Beautiful Make Up Studio website and would like to know more about your services and availability.",
  appointment:
    "Hello, I would like to book an appointment at Be Beautiful Make Up Studio. Please share the available timings.",
  bridal:
    "Hello, I am interested in your Bridal Makeup Package. Could you please share the details and availability?",
  service: (serviceName: string) =>
    `Hello, I would like to book an appointment for ${serviceName}. Please share the available timings.`,
  package: (packageName: string) =>
    `Hello, I am interested in the ${packageName}. Could you please share the details, final pricing, and availability?`,
  homeService:
    "Hello, I would like to enquire about your bridal / makeup home services in Kanpur. Please share availability and details.",
};

/** Genuine strengths grounded ONLY in verified Google & Justdial information */
export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "VLCC-Trained Artistry",
    description:
      "Led by founder Anju Verma, trained from VLCC, bringing structured technique in bridal makeup, skin preparation, and hair care.",
  },
  {
    number: "02",
    title: "Established in Civil Lines Since 2017",
    description:
      "Conveniently located near the Income Tax Office on VIP Road, welcoming women from across Kanpur for over nine years.",
  },
  {
    number: "03",
    title: "Consistently Rated 5.0 / 5",
    description:
      "Honoured with a 5.0 rating across both Google (4 reviews) and Justdial (16 ratings) for caring service and neat work.",
  },
  {
    number: "04",
    title: "Studio & Home Services",
    description:
      "Visit us any day from 11:00 AM to 8:00 PM, or enquire for home bridal makeup services on your special occasions.",
  },
] as const;
