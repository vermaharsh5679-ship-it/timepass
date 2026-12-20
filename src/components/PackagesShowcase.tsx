import Image from "next/image";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import {
  PACKAGE_CATEGORIES,
  PACKAGES,
  formatPackagePrice,
} from "@/data/packages";
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/data/business";
import { SectionHeading } from "@/components/SectionHeading";

export function PackagesShowcase() {
  const bridalPackages = PACKAGES.filter((p) => p.category === "bridal");
  const otherCategories = PACKAGE_CATEGORIES.filter((c) => c.id !== "bridal");

  return (
    <div className="space-y-24">
      {/* BRIDAL PACKAGES — Visually Luxurious Obsidian Editorial Showcase */}
      <section className="relative overflow-hidden bg-obsidian px-5 py-16 text-ivory sm:px-10 lg:px-14 lg:py-24">
        <div
          className="pointer-events-none absolute top-0 right-0 hidden h-full w-1/3 opacity-25 lg:block"
          aria-hidden="true"
        >
          <Image
            src="/images/bridal-editorial.jpg"
            alt=""
            fill
            sizes="33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent" />
        </div>

        <div className="relative z-10">
          <SectionHeading
            eyebrow="For the Wedding Day"
            title="Bridal Makeup Collections"
            description="Every bride has a unique vision, outfit, and skin story. Enquire on WhatsApp for personalised inclusions, pre-bridal planning, trial queries, and date availability with Anju Verma."
            tone="dark"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {bridalPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between border p-7 transition-colors sm:p-8 ${
                  pkg.highlighted
                    ? "border-champagne-light bg-ivory/[0.06]"
                    : "border-ivory/15 bg-ivory/[0.02] hover:border-champagne-light/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10.5px] font-medium tracking-[0.22em] text-champagne-light uppercase">
                      {pkg.tierLabel ?? "Bridal Collection"}
                    </p>
                    {pkg.highlighted && (
                      <Sparkles
                        className="h-4 w-4 text-champagne-light"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-light text-ivory">
                    {pkg.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-sand/75">
                    {pkg.description}
                  </p>

                  <div className="my-6 h-px bg-ivory/12" />

                  <p className="text-[10.5px] font-medium tracking-[0.2em] text-sand/60 uppercase">
                    Included Highlights
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-sand/85">
                    {pkg.includedServices.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-champagne-light"
                          strokeWidth={1.7}
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-ivory/12 pt-6">
                  <p className="font-serif text-2xl italic text-champagne-light">
                    {formatPackagePrice(pkg)}
                  </p>
                  <p className="mt-1 text-[11px] text-sand/55">
                    Final rate shared after consultation
                  </p>

                  <a
                    href={buildWhatsAppUrl(pkg.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 flex w-full items-center justify-center gap-2.5 px-5 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                      pkg.highlighted
                        ? "bg-champagne-light text-obsidian hover:bg-ivory"
                        : "border border-champagne-light/60 text-ivory hover:bg-champagne-light hover:text-obsidian"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                    Book Package
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Home Service Note */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-7 text-sm text-sand/80 sm:flex-row sm:items-center">
            <p>
              <strong className="font-medium text-ivory">
                Bridal Home Service Available:
              </strong>{" "}
              Prefer getting ready at your home or venue in Kanpur? Confirm
              travel coverage and dates directly with our studio.
            </p>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.homeService)}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link shrink-0 text-[11px] font-medium tracking-[0.2em] text-champagne-light uppercase"
            >
              Enquire Home Service →
            </a>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT, OCCASION & COMBO PACKAGES */}
      {otherCategories.map((category) => {
        const items = PACKAGES.filter((p) => p.category === category.id);
        return (
          <section key={category.id}>
            <SectionHeading
              eyebrow={category.eyebrow}
              title={category.label}
              description={category.description}
            />

            <div
              className={`mt-10 grid gap-6 ${
                items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
              }`}
            >
              {items.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col justify-between border border-hairline bg-cream/40 p-7 transition-colors hover:border-champagne/70 hover:bg-cream/70"
                >
                  <div>
                    <h3 className="font-serif text-[28px] font-light leading-snug text-espresso">
                      {pkg.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-taupe">
                      {pkg.description}
                    </p>

                    <div className="my-5 h-px bg-hairline" />

                    <ul className="space-y-2.5 text-sm text-espresso/85">
                      {pkg.includedServices.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark"
                            strokeWidth={1.7}
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 border-t border-hairline pt-5">
                    <div>
                      <p className="font-serif text-xl italic text-taupe">
                        {formatPackagePrice(pkg)}
                      </p>
                      <p className="text-[11px] text-taupe-light">
                        Customisable — confirm exact pricing via WhatsApp
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(pkg.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 border border-espresso px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-ivory"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                      Book Package
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
