"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { MessageCircle, Search, X } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
  formatServicePrice,
} from "@/data/services";
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/data/business";

export function ServicesCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ServiceCategoryId
  >("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return SERVICE_CATEGORIES.map((category) => {
      if (selectedCategory !== "all" && category.id !== selectedCategory) {
        return null;
      }
      const items = SERVICES.filter((service) => {
        if (service.category !== category.id) return false;
        if (!normalizedQuery) return true;
        return (
          service.name.toLowerCase().includes(normalizedQuery) ||
          service.description.toLowerCase().includes(normalizedQuery) ||
          category.label.toLowerCase().includes(normalizedQuery)
        );
      });
      if (items.length === 0) return null;
      return { ...category, items };
    }).filter((c): c is NonNullable<typeof c> => c !== null);
  }, [selectedCategory, normalizedQuery]);

  const totalMatching = filteredCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <div>
      {/* Controls Bar */}
      <div className="sticky top-20 z-20 -mx-5 border-b border-hairline bg-ivory/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Tabs */}
          <div
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0"
            role="tablist"
            aria-label="Service categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 border px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                selectedCategory === "all"
                  ? "border-espresso bg-espresso text-ivory"
                  : "border-hairline bg-ivory text-taupe hover:border-champagne hover:text-espresso"
              }`}
            >
              All Services ({SERVICES.length})
            </button>
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`shrink-0 border px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  selectedCategory === category.id
                    ? "border-espresso bg-espresso text-ivory"
                    : "border-hairline bg-ivory text-taupe hover:border-champagne hover:text-espresso"
                }`}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          {/* Minimal Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-taupe-light"
              strokeWidth={1.6}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search facial, waxing, spa..."
              aria-label="Search services"
              className="w-full border border-hairline bg-ivory py-2.5 pr-9 pl-10 text-sm text-espresso placeholder:text-taupe-light focus:border-champagne focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-taupe-light hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Pricing Transparency Note */}
      <div className="mt-8 flex flex-col gap-2 border-l-2 border-champagne bg-cream/70 px-5 py-4 text-xs leading-relaxed text-taupe sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong className="font-semibold text-espresso">Pricing note:</strong>{" "}
          All services are offered on a{" "}
          <span className="italic">Price on request</span> basis — charges are
          tailored to hair length, skin needs, product choice, and occasion. Tap{" "}
          <strong className="font-medium text-espresso">Book Now</strong> to
          enquire on WhatsApp.
        </p>
        <span className="shrink-0 font-medium text-champagne-dark">
          {totalMatching} {totalMatching === 1 ? "service" : "services"}
        </span>
      </div>

      {/* Service Categories & Editorial Rows */}
      {filteredCategories.length === 0 ? (
        <div className="mt-16 border border-hairline bg-cream/40 px-6 py-16 text-center">
          <p className="font-serif text-3xl text-espresso">
            No services match &ldquo;{query}&rdquo;
          </p>
          <p className="mt-3 text-sm text-taupe">
            Try another keyword or ask Anju Verma directly on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="border border-espresso px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-espresso uppercase hover:bg-espresso hover:text-ivory"
            >
              Reset Filters
            </button>
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-espresso px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-ivory uppercase hover:bg-champagne-dark"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-14 space-y-20">
          {filteredCategories.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-44">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Category Editorial Sidebar */}
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-44">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-cream">
                      <Image
                        src={category.editorialImage}
                        alt={`${category.label} editorial visual`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 32vw"
                        className="object-cover"
                      />
                      <div className="absolute bottom-3 left-3 bg-obsidian/70 px-2.5 py-1 text-[9.5px] tracking-[0.18em] text-ivory/90 uppercase backdrop-blur-xs">
                        Editorial Visual
                      </div>
                    </div>
                    <h2 className="mt-6 font-serif text-3xl font-light text-espresso sm:text-4xl">
                      {category.label}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-taupe">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Service Menu List */}
                <div className="lg:col-span-8">
                  <div className="divide-y divide-hairline border-t border-b border-hairline">
                    {category.items.map((service) => {
                      const priceInfo = formatServicePrice(service);
                      const waUrl = buildWhatsAppUrl(
                        WHATSAPP_MESSAGES.service(service.name)
                      );

                      return (
                        <article
                          key={service.id}
                          className="group flex flex-col justify-between gap-5 py-6 transition-colors hover:bg-cream/35 sm:flex-row sm:items-start sm:px-4"
                        >
                          <div className="max-w-xl">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-serif text-[25px] font-normal leading-snug text-espresso">
                                {service.name}
                              </h3>
                              {service.tag && (
                                <span className="border border-champagne/50 px-2 py-0.5 text-[10px] font-medium tracking-[0.16em] text-champagne-dark uppercase">
                                  {service.tag}
                                </span>
                              )}
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-taupe">
                              {service.description}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2.5 sm:text-right">
                            <div>
                              <p
                                className={`font-serif text-xl ${
                                  service.price === null
                                    ? "italic text-taupe"
                                    : "text-espresso"
                                }`}
                              >
                                {priceInfo.label}
                              </p>
                              {priceInfo.sublabel && (
                                <p className="text-[10.5px] tracking-[0.08em] text-taupe-light">
                                  {priceInfo.sublabel}
                                </p>
                              )}
                            </div>

                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 border border-espresso px-4 py-2 text-[10.5px] font-medium tracking-[0.18em] text-espresso uppercase transition-colors hover:border-champagne-dark hover:bg-champagne-dark hover:text-ivory"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5"
                                strokeWidth={1.6}
                              />
                              Book Now
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
