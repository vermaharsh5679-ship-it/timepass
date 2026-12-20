/**
 * SERVICES CATALOGUE — Editable Data File
 * ------------------------------------------------------------------
 * Beginner guide: Add, edit, or reorder services here.
 *
 * All services currently use `price: null` so they display
 * "Price on request — Enquire via WhatsApp".
 * To display a fixed starting price later, replace `null` with an INR number.
 */

export type ServiceCategoryId =
  | "makeup"
  | "hair-colour"
  | "hair-treatments"
  | "skin-care"
  | "massage";

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategoryId;
  description: string;
  price: number | null;
  priceNote?: string;
  featured?: boolean;
  editorialImage?: string;
  tag?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  editorialImage: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "makeup",
    label: "Makeup & Bridal",
    shortLabel: "Makeup",
    description:
      "Timeless bridal, party, reception, and soft day makeup tailored to your skin tone, outfit, and occasion.",
    editorialImage: "/images/makeup-artistry.jpg",
  },
  {
    id: "hair-colour",
    label: "Hair Colour & Mehndi",
    shortLabel: "Hair Colour",
    description:
      "Professional L'Oreal and Matrix hair colour, natural mehndi application, and tailored hair styling.",
    editorialImage: "/images/hair-nail-atelier.jpg",
  },
  {
    id: "hair-treatments",
    label: "Hair Treatments",
    shortLabel: "Hair Treatments",
    description:
      "Nanoplastia, straightening, rebonding, smoothening, hair spa, and hair flex treatments for soft, manageable hair.",
    editorialImage: "/images/hair-nail-atelier.jpg",
  },
  {
    id: "skin-care",
    label: "Skin, Facial & Grooming",
    shortLabel: "Skin & Waxing",
    description:
      "Facials, cleanups, waxing, manicure, pedicure, and threading & eyebrows — all performed with gentle care and hygiene.",
    editorialImage: "/images/skincare-ritual.jpg",
  },
  {
    id: "massage",
    label: "Massage",
    shortLabel: "Massage",
    description:
      "Relaxing body massage and soothing head massage to unwind, ease tension, and refresh yourself.",
    editorialImage: "/images/skincare-ritual.jpg",
  },
];

export const SERVICES: ServiceItem[] = [
  // Makeup & Bridal
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    category: "makeup",
    description:
      "Complete wedding-day makeup with personalised skin preparation and studio or home-service options.",
    price: null,
    featured: true,
    editorialImage: "/images/bridal-editorial.jpg",
    tag: "Signature",
  },
  {
    id: "party-occasion-makeup",
    name: "Party & Reception Makeup",
    category: "makeup",
    description:
      "Customised occasion makeup for engagements, sangeet, receptions, and festive gatherings.",
    price: null,
    featured: true,
    editorialImage: "/images/makeup-artistry.jpg",
  },
  {
    id: "basic-makeup",
    name: "Basic / Soft Day Makeup",
    category: "makeup",
    description:
      "Fresh, natural enhancement ideal for family gatherings, daytime celebrations, and understated elegance.",
    price: null,
  },
  {
    id: "bridal-at-home",
    name: "Bridal Makeup at Home",
    category: "makeup",
    description:
      "Dedicated bridal preparation in the comfort of your home or venue within Kanpur (confirm dates on WhatsApp).",
    price: null,
    tag: "Home Service",
  },

  // Hair Colour & Mehndi
  {
    id: "hair-colour-loreal-matrix",
    name: "Hair Colour (L'Oreal & Matrix)",
    category: "hair-colour",
    description:
      "Even, rich hair colouring using trusted L'Oreal and Matrix ranges tailored to your shade preference and hair type.",
    price: null,
    featured: true,
    editorialImage: "/images/hair-nail-atelier.jpg",
  },
  {
    id: "mehndi-application",
    name: "Mehndi Application",
    category: "hair-colour",
    description:
      "Neat, thorough section-by-section hair mehndi application for natural conditioning and lustre.",
    price: null,
  },
  {
    id: "hair-styling",
    name: "Hair Styling & Haircuts",
    category: "hair-colour",
    description:
      "Occasion updos, soft waves, blow-dry styling, and haircuts tailored to suit your face shape.",
    price: null,
  },

  // Hair Treatments
  {
    id: "nanoplastia",
    name: "Nanoplastia Hair Treatment",
    category: "hair-treatments",
    description:
      "Smooth, shine-restoring hair treatment crafted to tame frizz and improve overall hair texture.",
    price: null,
    featured: true,
    editorialImage: "/images/hair-nail-atelier.jpg",
    tag: "Popular",
  },
  {
    id: "hair-straightening",
    name: "Hair Straightening",
    category: "hair-treatments",
    description:
      "Sleek, polished hair straightening tailored to your hair length and density.",
    price: null,
  },
  {
    id: "hair-rebonding",
    name: "Hair Rebonding",
    category: "hair-treatments",
    description:
      "Long-lasting restructuring treatment for smooth, straight, manageable hair.",
    price: null,
  },
  {
    id: "hair-smoothening",
    name: "Hair Smoothening",
    category: "hair-treatments",
    description:
      "Natural-looking softness and frizz control that keeps hair movement light and silky.",
    price: null,
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    category: "hair-treatments",
    description:
      "Deep nourishing scalp and strand conditioning therapy to refresh dull, tired hair.",
    price: null,
    featured: true,
    editorialImage: "/images/hair-nail-atelier.jpg",
  },
  {
    id: "hair-flex",
    name: "Hair Flex",
    category: "hair-treatments",
    description:
      "Restorative hair flex treatment designed to enhance suppleness, strength, and natural shine.",
    price: null,
  },

  // Skin, Facial & Grooming
  {
    id: "facial",
    name: "Facial",
    category: "skin-care",
    description:
      "Customised facial treatments chosen after assessing your skin type, season, and upcoming occasions.",
    price: null,
    featured: true,
    editorialImage: "/images/skincare-ritual.jpg",
  },
  {
    id: "cleanup",
    name: "Cleanup",
    category: "skin-care",
    description:
      "Deep cleansing, gentle exfoliation, and soothing hydration for regular skincare maintenance.",
    price: null,
  },
  {
    id: "waxing",
    name: "Waxing",
    category: "skin-care",
    description:
      "Smooth, hygienic waxing performed with care for sensitive and normal skin types.",
    price: null,
  },
  {
    id: "manicure",
    name: "Manicure",
    category: "skin-care",
    description:
      "Gentle nail shaping, cuticle care, hand relaxation, and a clean polished finish.",
    price: null,
  },
  {
    id: "pedicure",
    name: "Pedicure",
    category: "skin-care",
    description:
      "Restorative foot soak, heel care, exfoliation, and neat nail grooming.",
    price: null,
  },
  {
    id: "threading-eyebrows",
    name: "Threading & Eyebrows",
    category: "skin-care",
    description:
      "Balanced eyebrow shaping and precise facial threading suited to your natural arch.",
    price: null,
  },

  // Massage
  {
    id: "body-massage",
    name: "Body Massage",
    category: "massage",
    description:
      "Calming full-body massage designed to relax tired muscles and restore comfort.",
    price: null,
  },
  {
    id: "head-massage",
    name: "Head Massage",
    category: "massage",
    description:
      "Soothing scalp and head massage to ease stress and leave you feeling refreshed.",
    price: null,
  },
];

export function formatServicePrice(service: ServiceItem): {
  label: string;
  sublabel: string | null;
} {
  if (service.price === null) {
    return {
      label: "Price on request",
      sublabel: "Enquire via WhatsApp",
    };
  }
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(service.price);
  return {
    label: `${formatted}${service.priceNote ? ` ${service.priceNote}` : ""}`,
    sublabel: "Enquire via WhatsApp",
  };
}
