/**
 * GALLERY / PORTFOLIO — Editable Data File
 * ------------------------------------------------------------------
 * IMPORTANT: We intentionally do NOT display generic stock photos as
 * the salon's actual customer work.
 *
 * Beginner guide — How to add your real salon photos:
 * 1. Save your photos inside: public/images/real/
 *    (for example: public/images/real/bridal-01.jpg)
 * 2. In the item below, change `imageSrc: null` to:
 *    imageSrc: "/images/real/bridal-01.jpg"
 * 3. Update the `title` and `caption` to describe that real look.
 */

export type GalleryCategoryId =
  | "all"
  | "bridal"
  | "party"
  | "hair-styling"
  | "hair-treatments"
  | "skin-care"
  | "salon-interior";

export interface GalleryItem {
  id: string;
  slotCode: string;
  category: Exclude<GalleryCategoryId, "all">;
  categoryLabel: string;
  title: string;
  caption: string;
  aspect: "portrait" | "tall" | "square" | "wide";
  /** Replace `null` with "/images/real/your-photo.jpg" once uploaded */
  imageSrc: string | null;
  alt: string;
}

export const GALLERY_CATEGORIES: { id: GalleryCategoryId; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "bridal", label: "Bridal Makeup" },
  { id: "party", label: "Party Makeup" },
  { id: "hair-styling", label: "Hair Styling" },
  { id: "hair-treatments", label: "Hair Treatments" },
  { id: "skin-care", label: "Skin Care" },
  { id: "salon-interior", label: "Salon Interior" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "bridal-01",
    slotCode: "B — 01",
    category: "bridal",
    categoryLabel: "Bridal Makeup",
    title: "Traditional Bridal Look",
    caption: "Upload a real bridal portrait from your studio archive (Justdial lists 26 bridal photos).",
    aspect: "tall",
    imageSrc: null,
    alt: "Placeholder slot for real traditional bridal makeup work at Be Beautiful Make Up Studio",
  },
  {
    id: "bridal-02",
    slotCode: "B — 02",
    category: "bridal",
    categoryLabel: "Bridal Makeup",
    title: "HD Bridal Close-Up",
    caption: "Add a close-up photograph showcasing eye detail, base finish, and jewellery setting.",
    aspect: "portrait",
    imageSrc: null,
    alt: "Placeholder slot for real HD bridal closeup work",
  },
  {
    id: "party-01",
    slotCode: "P — 01",
    category: "party",
    categoryLabel: "Party Makeup",
    title: "Reception / Evening Glam",
    caption: "Upload a real party or reception look created at the studio.",
    aspect: "square",
    imageSrc: null,
    alt: "Placeholder slot for real party makeup look",
  },
  {
    id: "hair-style-01",
    slotCode: "H — 01",
    category: "hair-styling",
    categoryLabel: "Hair Styling",
    title: "Hair Colour & Styling",
    caption: "Add a real L'Oreal or Matrix hair colouring photograph from your client archive.",
    aspect: "tall",
    imageSrc: null,
    alt: "Placeholder slot for real hair styling and colour work",
  },
  {
    id: "hair-treat-01",
    slotCode: "T — 01",
    category: "hair-treatments",
    categoryLabel: "Hair Treatments",
    title: "Nanoplastia / Smoothening Result",
    caption: "Replace with a real Nanoplastia, straightening, rebonding, or smoothening photograph.",
    aspect: "portrait",
    imageSrc: null,
    alt: "Placeholder slot for real hair treatment result",
  },
  {
    id: "interior-01",
    slotCode: "S — 01",
    category: "salon-interior",
    categoryLabel: "Salon Interior",
    title: "Civil Lines Studio Ambience",
    caption: "Add a real photo of your studio interior near Income Tax Office, VIP Road.",
    aspect: "wide",
    imageSrc: null,
    alt: "Placeholder slot for real salon interior photograph",
  },
  {
    id: "skin-01",
    slotCode: "K — 01",
    category: "skin-care",
    categoryLabel: "Skin Care",
    title: "Facial & Skincare Ritual",
    caption: "Upload a real treatment room or skincare setup photo from the salon.",
    aspect: "square",
    imageSrc: null,
    alt: "Placeholder slot for real skincare treatment photo",
  },
  {
    id: "massage-01",
    slotCode: "M — 01",
    category: "skin-care",
    categoryLabel: "Skin Care",
    title: "Manicure, Pedicure & Care",
    caption: "Add a real close-up of manicure, pedicure, or grooming services at the studio.",
    aspect: "portrait",
    imageSrc: null,
    alt: "Placeholder slot for real manicure and pedicure work",
  },
  {
    id: "bridal-03",
    slotCode: "B — 03",
    category: "bridal",
    categoryLabel: "Bridal Makeup",
    title: "Engagement & Pre-Wedding Look",
    caption: "Upload a real engagement or sangeet look styled by Anju Verma.",
    aspect: "square",
    imageSrc: null,
    alt: "Placeholder slot for real engagement makeup work",
  },
];
