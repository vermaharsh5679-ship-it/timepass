"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryId,
} from "@/data/gallery";
import { BUSINESS } from "@/data/business";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategoryId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  const getAspectClass = (aspect: string) => {
    switch (aspect) {
      case "tall":
        return "aspect-[3/4]";
      case "wide":
        return "aspect-[16/10]";
      case "square":
        return "aspect-square";
      default:
        return "aspect-[4/5]";
    }
  };

  return (
    <div>
      {/* Portfolio & Instagram Link Banner */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 border border-hairline bg-cream/70 px-6 py-5 text-sm leading-relaxed text-taupe sm:flex-row sm:items-center">
        <div>
          <p className="font-medium text-espresso">
            Latest Salon Work on Instagram
          </p>
          <p className="mt-1">
            To keep this portfolio authentic, we display only real client
            photographs — no stock images. View recent bridal and salon looks on{" "}
            <strong className="font-medium text-espresso">
              {BUSINESS.socials.instagramHandle}
            </strong>
            .
          </p>
        </div>
        <a
          href={BUSINESS.socials.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 border border-espresso bg-espresso px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:border-champagne-dark hover:bg-champagne-dark"
        >
          Follow on Instagram
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Gallery categories"
      >
        {GALLERY_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === category.id}
            onClick={() => {
              setActiveCategory(category.id);
              setLightboxIndex(null);
            }}
            className={`border px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors ${
              activeCategory === category.id
                ? "border-espresso bg-espresso text-ivory"
                : "border-hairline bg-ivory text-taupe hover:border-champagne hover:text-espresso"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Editorial Masonry Grid */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openLightbox(idx)}
            className="group block w-full break-inside-avoid border border-hairline bg-cream/40 text-left transition-colors hover:border-champagne focus:border-champagne focus:outline-none"
          >
            <div
              className={`relative w-full overflow-hidden ${getAspectClass(
                item.aspect
              )}`}
            >
              {item.imageSrc ? (
                <>
                  <Image
                    src={item.imageSrc}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-obsidian/0 transition-colors group-hover:bg-obsidian/20" />
                </>
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-cream to-sand/55 p-6">
                  <div className="flex items-center justify-between text-[10px] tracking-[0.22em] text-champagne-dark uppercase">
                    <span>{item.slotCode}</span>
                    <span>Photo Slot</span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center border border-champagne/45 text-champagne-dark transition-transform duration-300 group-hover:scale-105">
                      <Camera className="h-5 w-5" strokeWidth={1.4} />
                    </div>
                    <p className="mt-5 font-serif text-2xl font-light text-espresso">
                      {item.title}
                    </p>
                    <p className="mt-2 max-w-[24ch] text-xs leading-relaxed text-taupe">
                      {item.caption}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-hairline/80 pt-3 text-[10px] tracking-[0.18em] text-taupe uppercase">
                    <span>{item.categoryLabel}</span>
                    <Expand className="h-3.5 w-3.5 text-champagne-dark" />
                  </div>
                </div>
              )}
            </div>

            {item.imageSrc && (
              <div className="flex items-center justify-between px-4 py-3.5">
                <div>
                  <p className="font-serif text-xl text-espresso">
                    {item.title}
                  </p>
                  <p className="text-[11px] tracking-[0.14em] text-taupe uppercase">
                    {item.categoryLabel}
                  </p>
                </div>
                <Expand className="h-4 w-4 text-taupe transition-colors group-hover:text-champagne-dark" />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close preview"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-champagne-light hover:text-champagne-light"
          >
            <X className="h-5 w-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous item"
                className="absolute left-4 hidden h-12 w-12 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-champagne-light sm:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next item"
                className="absolute right-4 hidden h-12 w-12 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-champagne-light sm:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="w-full max-w-2xl border border-ivory/15 bg-ivory p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.imageSrc ? (
              <div className="relative aspect-[4/5] max-h-[65vh] w-full overflow-hidden bg-cream">
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 768px) 95vw, 640px"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border border-dashed border-champagne/50 bg-cream px-6 text-center">
                <Camera
                  className="h-8 w-8 text-champagne-dark"
                  strokeWidth={1.3}
                />
                <p className="mt-4 text-[11px] tracking-[0.22em] text-champagne-dark uppercase">
                  Slot {activeItem.slotCode} · Ready for Photo
                </p>
                <p className="mt-2 font-serif text-3xl font-light text-espresso">
                  {activeItem.title}
                </p>
                <p className="mt-3 max-w-md text-sm text-taupe">
                  Add your photograph inside{" "}
                  <code className="bg-ivory px-1.5 py-0.5 text-xs">
                    public/images/real/
                  </code>{" "}
                  and update{" "}
                  <code className="bg-ivory px-1.5 py-0.5 text-xs">
                    {activeItem.id}
                  </code>{" "}
                  in <code className="bg-ivory px-1.5 py-0.5 text-xs">src/data/gallery.ts</code>.
                </p>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10.5px] tracking-[0.2em] text-champagne-dark uppercase">
                  {activeItem.categoryLabel}
                </p>
                <h3 className="font-serif text-2xl text-espresso">
                  {activeItem.title}
                </h3>
              </div>
              <span className="text-xs text-taupe">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
