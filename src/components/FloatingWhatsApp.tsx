"use client";

import { MessageCircle } from "lucide-react";
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/data/business";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(WHATSAPP_MESSAGES.appointment);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book an appointment on WhatsApp"
      className="group fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full border border-champagne-light/40 bg-whatsapp px-3.5 py-2.5 text-ivory shadow-[0_10px_28px_rgba(24,19,16,0.22)] transition-all duration-300 hover:bg-whatsapp-hover hover:shadow-[0_14px_34px_rgba(24,19,16,0.3)] sm:right-6 sm:bottom-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.7} />
      <span className="hidden text-[11px] font-medium tracking-[0.16em] uppercase sm:inline">
        Book on WhatsApp
      </span>
    </a>
  );
}
