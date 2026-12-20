import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/data/business";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.name} | Bridal Makeup & Luxury Beauty Salon in Civil Lines, Kanpur`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Be Beautiful Make Up Studio in Civil Lines, Kanpur — VLCC-trained bridal makeup artistry, skincare, facials, hair colour, hair treatments, manicure & home bridal services since 2017. Open all 7 days, 11 AM – 8 PM.",
  keywords: [
    "Be Beautiful Make Up Studio",
    "beauty parlour in Civil Lines Kanpur",
    "best beauty salon in Kanpur",
    "bridal makeup artist in Kanpur",
    "Anju Verma makeup artist Kanpur",
    "facial and skincare services in Civil Lines",
    "ladies beauty salon VIP Road Kanpur",
    "home bridal makeup Kanpur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Civil Lines, Kanpur`,
    description:
      "VLCC-trained bridal makeup artistry, hair colour, skincare & luxury beauty care in Civil Lines, Kanpur. Rated 5.0 on Google & Justdial.",
    images: [
      {
        url: "/images/hero-atelier.jpg",
        width: 1408,
        height: 768,
        alt: `${BUSINESS.name} editorial beauty vanity`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} | Civil Lines, Kanpur`,
    description:
      "Bridal makeup artistry, skincare & hair treatments by VLCC-trained artist Anju Verma. Open daily 11 AM – 8 PM.",
    images: ["/images/hero-atelier.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory font-sans text-espresso">
        <JsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
