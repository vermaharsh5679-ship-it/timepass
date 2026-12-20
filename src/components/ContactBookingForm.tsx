"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";

const SERVICE_OPTIONS = [
  "Bridal Makeup Package",
  "Engagement Makeup",
  "Party & Reception Makeup",
  "Basic / Soft Day Makeup",
  "Hair Colour (L'Oreal & Matrix)",
  "Mehndi Application",
  "Nanoplastia / Hair Treatment",
  "Straightening / Rebonding / Smoothening",
  "Hair Spa / Hair Flex",
  "Facial / Cleanup",
  "Waxing",
  "Manicure / Pedicure",
  "Threading & Eyebrows",
  "Body Massage / Head Massage",
  "Home Service Enquiry",
  "General Enquiry",
];

export function ContactBookingForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [locationType, setLocationType] = useState<"Studio Visit" | "Home Service">(
    "Studio Visit"
  );
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      `Hello, I would like to request an appointment at Be Beautiful Make Up Studio.`,
      name.trim() ? `Name: ${name.trim()}` : null,
      `Service: ${service}`,
      `Preference: ${locationType}`,
      date ? `Preferred Date: ${date}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      `Please share available timings and details.`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-cream/45 p-7 sm:p-10"
    >
      <p className="text-[11px] font-medium tracking-[0.22em] text-champagne-dark uppercase">
        WhatsApp Appointment Request
      </p>
      <h3 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
        Compose Your Enquiry
      </h3>
      <p className="mt-2 text-sm text-taupe">
        Fill in the details below and we will open WhatsApp with your message
        ready to send — no account or payment required.
      </p>

      <div className="mt-7 space-y-5">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-[11px] font-medium tracking-[0.18em] text-espresso uppercase"
          >
            Your Name
          </label>
          <input
            id="booking-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya Sharma"
            className="mt-2 w-full border border-hairline bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe-light focus:border-champagne focus:outline-none"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="booking-service"
              className="block text-[11px] font-medium tracking-[0.18em] text-espresso uppercase"
            >
              Service / Package
            </label>
            <select
              id="booking-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-2 w-full border border-hairline bg-ivory px-4 py-3 text-sm text-espresso focus:border-champagne focus:outline-none"
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-date"
              className="block text-[11px] font-medium tracking-[0.18em] text-espresso uppercase"
            >
              Preferred Date
            </label>
            <input
              id="booking-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-2 w-full border border-hairline bg-ivory px-4 py-3 text-sm text-espresso focus:border-champagne focus:outline-none"
            />
          </div>
        </div>

        <div>
          <span className="block text-[11px] font-medium tracking-[0.18em] text-espresso uppercase">
            Appointment Preference
          </span>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(["Studio Visit", "Home Service"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLocationType(option)}
                className={`border px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  locationType === option
                    ? "border-espresso bg-espresso text-ivory"
                    : "border-hairline bg-ivory text-taupe hover:border-champagne"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-notes"
            className="block text-[11px] font-medium tracking-[0.18em] text-espresso uppercase"
          >
            Additional Notes (Optional)
          </label>
          <textarea
            id="booking-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share preferred time (11 AM – 8 PM), event type, or questions..."
            className="mt-2 w-full resize-none border border-hairline bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe-light focus:border-champagne focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 bg-espresso px-6 py-4 text-[11.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-whatsapp"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
          Continue to WhatsApp
        </button>
      </div>
    </form>
  );
}
