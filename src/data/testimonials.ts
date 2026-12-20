/**
 * VERIFIED CUSTOMER TESTIMONIALS
 * ------------------------------------------------------------------
 * Every quote below is copied verbatim from real, publicly visible
 * reviews on Google and Justdial. No testimonials are invented.
 */

export interface Testimonial {
  id: string;
  author: string;
  source: "Google" | "Justdial";
  badge?: string;
  dateLabel?: string;
  rating: number | null; // Justdial text list doesn't display per-review stars individually
  serviceTag?: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "google-harsh-verma",
    author: "Harsh Verma",
    source: "Google",
    badge: "Local Guide",
    dateLabel: "Google Review",
    rating: 5,
    quote:
      "The place is fantastic with good staff behaviour and a pretty nice treatment. Also the work is really good than others salon and price is also not very much high.",
  },
  {
    id: "google-abhay-purwar",
    author: "Abhay Purwar",
    source: "Google",
    badge: "Local Guide",
    dateLabel: "9 months ago",
    rating: 5,
    serviceTag: "Wedding & event preparation · Make-up services",
    quote: "Excellent Work done. I would 100% recommend.",
  },
  {
    id: "justdial-santosh",
    author: "Santosh",
    source: "Justdial",
    dateLabel: "02 Jun 2017",
    rating: null,
    quote:
      "One of the best saloon with professional work and owner is very respectful and caring.",
  },
  {
    id: "justdial-preeti",
    author: "Preeti",
    source: "Justdial",
    dateLabel: "03 Jun 2017",
    rating: null,
    quote: "It is a very nice studio good",
  },
  {
    id: "justdial-himanshu",
    author: "Himanshu",
    source: "Justdial",
    dateLabel: "08 Apr 2017",
    rating: null,
    quote: "Very good service.",
  },
  {
    id: "justdial-twinkle",
    author: "Twinkle",
    source: "Justdial",
    dateLabel: "02 Jun 2017",
    rating: null,
    quote: "Excellent",
  },
];
