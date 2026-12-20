# Be Beautiful Make Up Studio — Website

Official website for **Be Beautiful Make Up Studio**, Civil Lines, Kanpur — founded by **Anju Verma** (trained from VLCC), established in **2017**.

## Running the Website Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm start
```

## Beginner Guide — Updating Your Business Details

All editable content lives in **one folder**: `src/data/`. You never need to edit page layouts to update prices, phone numbers, or photos.

| File | What you edit here |
| --- | --- |
| `src/data/business.ts` | Studio name, phone/WhatsApp number, address, opening hours, social links, and Anju Verma's About Us story & portrait path. |
| `src/data/services.ts` | Service names, descriptions, categories, and INR prices (`null` = "Price on request"). |
| `src/data/packages.ts` | Bridal, Engagement, Party/Occasion, and Beauty Combo packages, inclusions, and starting prices. |
| `src/data/gallery.ts` | Portfolio photos and categories. |
| `src/data/testimonials.ts` | Verified customer reviews from Google & Justdial. |

### Adding Real Photos

1. Copy your real salon & bridal photos into `public/images/real/` (for example, `bridal-01.jpg` and `anju-verma.jpg`).
2. For Anju Verma's portrait, set `portraitSrc: "/images/real/anju-verma.jpg"` in `src/data/business.ts`.
3. For gallery photos, set `imageSrc: "/images/real/bridal-01.jpg"` on the matching item in `src/data/gallery.ts`.

### Details to Confirm Before Going Live

1. **WhatsApp number**: Both mobile numbers (`7982721722` and `9654485164`) are displayed across the site. WhatsApp booking links currently route to `917982721722` — change `whatsappNumber` in `src/data/business.ts` if you prefer `919654485164`.
2. **Social links**: Instagram (`@bbmakeup6529`) is linked live across the site. Add your exact Facebook page URL in `src/data/business.ts` if you'd like to display it too.
3. **Final prices**: All services and packages currently display `Price on request` with WhatsApp enquiry links. If you ever want to display fixed starting rates, replace `price: null` with a number in `src/data/services.ts` or `src/data/packages.ts`.
4. **Domain URL**: Update `siteUrl` in `src/data/business.ts` once deployed so SEO canonical URLs and `sitemap.xml` point to your live domain.
5. **Owner photo & story**: Anju Verma's real portrait (`public/images/real/anju-verma.jpg`) and About Me story are already live in `src/data/business.ts`.
