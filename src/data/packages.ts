/**
 * PACKAGES — Editable Data File
 * ------------------------------------------------------------------
 * Beginner guide: Update package details, inclusions, and starting
 * prices here. Unconfirmed prices are intentionally left as `null`
 * ("Price on request") so you can fill in your exact rates later.
 */

export type PackageCategory =
  | "bridal"
  | "engagement"
  | "occasion"
  | "combo";

export interface SalonPackage {
  id: string;
  category: PackageCategory;
  name: string;
  tierLabel?: string;
  description: string;
  includedServices: string[];
  price: number | null; // null = "Price on request" (editable placeholder)
  priceNote?: string;
  highlighted?: boolean;
  whatsappMessage: string;
}

export const PACKAGE_CATEGORIES: {
  id: PackageCategory;
  label: string;
  eyebrow: string;
  description: string;
}[] = [
  {
    id: "bridal",
    label: "Bridal Packages",
    eyebrow: "For the Wedding Day",
    description:
      "Tailored bridal preparation led by VLCC-trained founder Anju Verma. Studio and home-service bookings available by appointment.",
  },
  {
    id: "engagement",
    label: "Engagement Packages",
    eyebrow: "Pre-Wedding Celebrations",
    description:
      "Softly sculpted, photograph-ready looks crafted for ring ceremonies, roka, and intimate celebrations.",
  },
  {
    id: "occasion",
    label: "Party & Occasion",
    eyebrow: "Evening & Festive",
    description:
      "Polished makeup looks for receptions, sangeet nights, weddings you are attending, and festive gatherings.",
  },
  {
    id: "combo",
    label: "Beauty Combos",
    eyebrow: "Curated Studio Care",
    description:
      "Thoughtful combinations of regular skincare, nail care, and hair treatments to refresh your routine.",
  },
];

export const PACKAGES: SalonPackage[] = [
  // Bridal Packages (visually prominent luxury tier)
  {
    id: "basic-bridal",
    category: "bridal",
    tierLabel: "Collection I",
    name: "Basic Bridal Makeup",
    description:
      "A classic, graceful bridal look designed for intimate ceremonies and daytime weddings with neat finishing.",
    includedServices: [
      "Pre-makeup skin preparation",
      "Classic bridal makeup tailored to your outfit",
      "Confirm hairstyling, draping & inclusions on WhatsApp",
    ],
    price: null,
    whatsappMessage:
      "Hello, I am interested in your Basic Bridal Makeup Package. Could you please share the included services, pricing, and availability?",
  },
  {
    id: "premium-bridal",
    category: "bridal",
    tierLabel: "Collection II · Most Requested",
    name: "Premium Bridal Makeup",
    description:
      "Long-wear, high-definition bridal artistry crafted to look luminous both in person and under wedding photography lighting.",
    includedServices: [
      "Dedicated bridal consultation & skin prep",
      "Premium bridal makeup tailored to your outfit",
      "Confirm hairstyling, jewellery setting & draping on WhatsApp",
    ],
    price: null,
    highlighted: true,
    whatsappMessage:
      "Hello, I am interested in your Premium Bridal Makeup Package. Could you please share the included services, pricing, and availability?",
  },
  {
    id: "luxury-bridal",
    category: "bridal",
    tierLabel: "Collection III · Bespoke",
    name: "Luxury Bridal Makeup",
    description:
      "Our most personalised bridal experience with custom pre-bridal planning and dedicated attention on your wedding day.",
    includedServices: [
      "Personalised skin & makeup consultation with Anju Verma",
      "Luxe bespoke bridal makeup finish",
      "Enquire about pre-bridal care & home-venue option",
    ],
    price: null,
    whatsappMessage:
      "Hello, I am interested in your Luxury Bridal Makeup Package. Could you please share full details, pre-bridal options, and availability?",
  },

  // Engagement Packages
  {
    id: "engagement-makeup",
    category: "engagement",
    name: "Engagement Makeup",
    description:
      "Refined, luminous makeup crafted for your engagement ceremony so your natural features shine effortlessly.",
    includedServices: [
      "Customised skin preparation",
      "Engagement makeup tailored to your outfit",
      "Long-wear setting for photography",
    ],
    price: null,
    whatsappMessage:
      "Hello, I am interested in your Engagement Makeup Package. Could you please share the details and availability?",
  },
  {
    id: "engagement-makeup-hair",
    category: "engagement",
    name: "Engagement Makeup + Hairstyling",
    description:
      "A coordinated makeup and hairstyling booking for ring ceremonies and sangeet evenings.",
    includedServices: [
      "Customised engagement makeup",
      "Coordinated hairstyling",
      "Confirm dupatta/jewellery setting on WhatsApp",
    ],
    price: null,
    whatsappMessage:
      "Hello, I am interested in your Engagement Makeup + Hairstyling Package. Could you please share the details and availability?",
  },

  // Party & Occasion Packages
  {
    id: "party-makeup",
    category: "occasion",
    name: "Party Makeup",
    description:
      "Fresh, polished makeup tailored for wedding guests, birthdays, and family celebrations.",
    includedServices: [
      "Skin prep & base matching",
      "Occasion eye & lip artistry",
      "Confirm hairstyling & draping options on WhatsApp",
    ],
    price: null,
    whatsappMessage:
      "Hello, I would like to enquire about your Party Makeup Package. Please share pricing and available slots.",
  },
  {
    id: "reception-makeup",
    category: "occasion",
    name: "Reception Makeup",
    description:
      "Evening-ready elegance balanced for flash photography, rich textiles, and statement jewellery.",
    includedServices: [
      "Evening skin prep & luminous base",
      "Defined eye makeup suited to your attire",
      "Confirm hairstyling & draping options on WhatsApp",
    ],
    price: null,
    whatsappMessage:
      "Hello, I am interested in your Reception Makeup Package. Please share the details and availability.",
  },
  {
    id: "festive-makeup",
    category: "occasion",
    name: "Festive Makeup",
    description:
      "Warm, radiant looks crafted for Diwali, Karva Chauth, Eid, Teej, and traditional family pujas.",
    includedServices: [
      "Fresh, comfortable everyday-luxe base",
      "Customised festive finish",
      "Quick hairstyling add-on available on request",
    ],
    price: null,
    whatsappMessage:
      "Hello, I would like to book Festive Makeup. Please share the details and available timings.",
  },

  // Beauty Combos
  {
    id: "combo-facial-cleanup",
    category: "combo",
    name: "Facial + Cleanup Combo",
    description:
      "Maintain smooth, glowing skin across seasons — ideal to schedule ahead of family functions.",
    includedServices: [
      "Skin consultation",
      "Customised facial (chosen for your skin type)",
      "Deep cleansing follow-up cleanup",
    ],
    price: null,
    whatsappMessage:
      "Hello, I would like to enquire about the Facial + Cleanup Combo. Please share details and combo pricing.",
  },
  {
    id: "combo-mani-pedi",
    category: "combo",
    name: "Manicure + Pedicure Combo",
    description:
      "Complete hand and foot grooming paired in one serene studio visit.",
    includedServices: [
      "Deluxe or spa manicure",
      "Restorative pedicure",
      "Cuticle care, shaping & neat polish",
    ],
    price: null,
    whatsappMessage:
      "Hello, I would like to enquire about the Manicure + Pedicure Combo. Please share details and pricing.",
  },
  {
    id: "combo-hair-care",
    category: "combo",
    name: "Hair Spa + Haircut Combo",
    description:
      "Pair a nourishing hair spa session with a fresh haircut and blow-dry finish.",
    includedServices: [
      "Deep conditioning hair spa",
      "Tailored haircut",
      "Confirm available combo pricing on WhatsApp",
    ],
    price: null,
    whatsappMessage:
      "Hello, I would like to enquire about the Hair Spa + Haircut Combo. Please share details and pricing.",
  },
];

export function formatPackagePrice(pkg: SalonPackage): string {
  if (pkg.price === null) {
    return "Price on request";
  }
  return `Starting from ${new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(pkg.price)}`;
}
