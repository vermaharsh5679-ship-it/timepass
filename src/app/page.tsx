import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Clock,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import {
  BUSINESS,
  WHATSAPP_MESSAGES,
  WHY_CHOOSE_US,
  buildWhatsAppUrl,
} from "@/data/business";
import { SERVICES, formatServicePrice } from "@/data/services";
import { GALLERY_ITEMS } from "@/data/gallery";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const featuredServices = SERVICES.filter((s) => s.featured).slice(0, 6);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const featuredTestimonials = TESTIMONIALS.slice(0, 4);

  return (
    <>
      {/* B. HERO SECTION */}
      <section className="relative flex min-h-[calc(100vh-5rem)] max-h-[900px] items-end overflow-hidden bg-obsidian">
        <Image
          src="/images/hero-atelier.jpg"
          alt="Serene luxury vanity at Be Beautiful Make Up Studio"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Editorial scrim ensuring high contrast without washing out warm ivory stone */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/45 to-obsidian/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/25 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-20 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-champagne-light" aria-hidden="true" />
              <p className="text-[11px] font-medium tracking-[0.26em] text-champagne-light uppercase">
                Civil Lines, Kanpur · Est. {BUSINESS.establishedYear}
              </p>
            </div>

            <h1 className="mt-5 font-serif text-5xl font-light leading-[1.04] tracking-[-0.015em] text-ivory sm:text-6xl lg:text-[74px]">
              Refined beauty,
              <br />
              <span className="italic text-sand">thoughtfully crafted.</span>
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-sand/90 sm:text-base">
              {BUSINESS.name} is a calm, established beauty salon and bridal
              studio led by VLCC-trained artist {BUSINESS.owner.name} — offering
              timeless makeup, skin rituals, and attentive hair care.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.appointment)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-champagne-light px-7 py-4 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:bg-ivory"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                Book Appointment
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 border border-ivory/45 bg-obsidian/25 px-7 py-4 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase backdrop-blur-xs transition-colors hover:border-ivory hover:bg-ivory hover:text-obsidian"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              </Link>
            </div>
          </div>

          {/* Quiet Verified Details Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-ivory/20 pt-6 text-ivory sm:mt-16 sm:grid-cols-4">
            <div>
              <p className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-champagne-light uppercase">
                <Star className="h-3 w-3 fill-champagne-light text-champagne-light" />
                Verified Rating
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl">
                {BUSINESS.ratings.google.score} / 5{" "}
                <span className="font-sans text-xs text-sand/70">
                  Google & Justdial
                </span>
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-champagne-light uppercase">
                <Clock className="h-3 w-3" />
                Open Daily
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl">
                11 AM – 8 PM
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] text-champagne-light uppercase">
                Founder & Artist
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl">
                {BUSINESS.owner.name}{" "}
                <span className="font-sans text-xs text-sand/70">
                  (VLCC)
                </span>
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-champagne-light uppercase">
                <MapPin className="h-3 w-3" />
                Location
              </p>
              <p className="mt-1.5 font-serif text-xl sm:text-2xl">
                Civil Lines, Kanpur
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. INTRODUCTION */}
      <section className="border-b border-hairline bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.24em] text-champagne-dark uppercase">
              A Personal Beauty Studio
            </p>
            <h2 className="mt-5 font-serif text-3xl font-light leading-[1.3] text-espresso sm:text-4xl lg:text-[44px]">
              &ldquo;Every visit should feel unhurried, respectful, and tailored
              to the quiet confidence you carry into the world.&rdquo;
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-taupe">
              Since opening in {BUSINESS.establishedYear} near the Income Tax
              Office on VIP Road, {BUSINESS.name} has welcomed women across
              Kanpur for bridal preparation, skincare, hair rituals, and everyday
              grooming — all guided personally by {BUSINESS.owner.name}.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="editorial-link text-[11px] font-medium tracking-[0.2em] text-espresso uppercase hover:text-champagne-dark"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* D. FEATURED SERVICES */}
      <section className="bg-cream/55 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Signature Menu"
                title="Featured Services"
                description="Explore popular makeup, hair colour, scalp ritual, and skincare treatments. Every service is priced on request — message us on WhatsApp for rates and availability."
              />
              <Link
                href="/services"
                className="editorial-link shrink-0 self-start text-[11px] font-medium tracking-[0.2em] text-espresso uppercase hover:text-champagne-dark md:self-auto"
              >
                View Full Services Menu
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => {
              const priceInfo = formatServicePrice(service);
              return (
                <Reveal key={service.id} delayMs={index * 60}>
                  <article className="group flex h-full flex-col justify-between border-b border-hairline pb-7">
                    <div>
                      <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-cream">
                        <Image
                          src={
                            service.editorialImage ??
                            "/images/makeup-artistry.jpg"
                          }
                          alt={`${service.name} editorial visual`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div className="absolute top-3 left-3 bg-obsidian/70 px-2.5 py-1 text-[9.5px] tracking-[0.18em] text-ivory/90 uppercase backdrop-blur-xs">
                          Editorial Visual
                        </div>
                        {service.tag && (
                          <div className="absolute right-3 bottom-3 bg-ivory/95 px-2.5 py-1 text-[9.5px] font-medium tracking-[0.18em] text-espresso uppercase">
                            {service.tag}
                          </div>
                        )}
                      </div>

                      <h3 className="mt-5 font-serif text-[27px] font-normal leading-snug text-espresso">
                        {service.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between gap-4 pt-3">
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
                          <p className="text-[10.5px] text-taupe-light">
                            {priceInfo.sublabel}
                          </p>
                        )}
                      </div>
                      <a
                        href={buildWhatsAppUrl(
                          WHATSAPP_MESSAGES.service(service.name)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[11px] font-medium tracking-[0.18em] text-espresso uppercase hover:text-champagne-dark"
                      >
                        Book Now
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. BRIDAL & SPECIAL OCCASION FEATURE */}
      <section className="bg-obsidian text-ivory">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-ivory/15">
                <Image
                  src="/images/bridal-editorial.jpg"
                  alt="Indian bridal trousseau and makeup editorial still life"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-obsidian/75 px-3 py-1 text-[9.5px] tracking-[0.2em] text-champagne-light uppercase backdrop-blur-xs">
                  Bridal Mood Editorial
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <SectionHeading
                eyebrow="Bridal & Weddings"
                title="Graceful Bridal Artistry, Tailored to Your Day"
                description="Your wedding morning deserves calm preparation and a timeless finish that feels like you. Choose from Basic, Premium, and Luxury Bridal Collections — along with engagement, reception, festive, and home-venue bridal services across Kanpur."
                tone="dark"
              />

              <div className="mt-10 grid gap-6 border-t border-ivory/15 pt-8 sm:grid-cols-3">
                <div>
                  <p className="text-[10.5px] tracking-[0.22em] text-champagne-light uppercase">
                    01 · Bridal
                  </p>
                  <p className="mt-2 font-serif text-xl text-ivory">
                    Wedding Day Looks
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand/70">
                    Basic, Premium & Luxury packages tailored to your attire.
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] tracking-[0.22em] text-champagne-light uppercase">
                    02 · Pre-Wedding
                  </p>
                  <p className="mt-2 font-serif text-xl text-ivory">
                    Engagement & Sangeet
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand/70">
                    Coordinated makeup & hairstyling for celebrations.
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] tracking-[0.22em] text-champagne-light uppercase">
                    03 · Convenience
                  </p>
                  <p className="mt-2 font-serif text-xl text-ivory">
                    Home Service Option
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand/70">
                    Bridal makeup at home available — enquire for dates.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.bridal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-champagne-light px-7 py-4 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:bg-ivory"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                  Enquire Bridal Dates
                </a>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 border border-ivory/35 px-7 py-4 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-ivory hover:bg-ivory hover:text-obsidian"
                >
                  View All Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* F. GALLERY PREVIEW */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Portfolio"
                title="Studio Work & Archive"
                description="We display only authentic photographs of real studio clients — no stock photos disguised as salon work. Add your actual bridal, hair, and interior photographs anytime."
              />
              <Link
                href="/gallery"
                className="editorial-link shrink-0 self-start text-[11px] font-medium tracking-[0.2em] text-espresso uppercase hover:text-champagne-dark md:self-auto"
              >
                Open Full Gallery
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {previewGallery.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 60}>
                <Link
                  href="/gallery"
                  className="group block border border-hairline bg-cream/40 transition-colors hover:border-champagne"
                >
                  <div className="relative flex aspect-[3/4] flex-col justify-between p-5">
                    {item.imageSrc ? (
                      <Image
                        src={item.imageSrc}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-champagne-dark uppercase">
                          <span>{item.slotCode}</span>
                          <span>Real Photo Slot</span>
                        </div>
                        <div className="my-auto flex flex-col items-center text-center">
                          <div className="flex h-12 w-12 items-center justify-center border border-champagne/45 text-champagne-dark transition-transform group-hover:scale-105">
                            <Camera className="h-5 w-5" strokeWidth={1.4} />
                          </div>
                          <p className="mt-4 font-serif text-xl font-light text-espresso">
                            {item.title}
                          </p>
                          <p className="mt-1.5 text-[11px] text-taupe">
                            {item.categoryLabel}
                          </p>
                        </div>
                        <div className="border-t border-hairline pt-2.5 text-center text-[9.5px] tracking-[0.18em] text-taupe-light uppercase">
                          Ready to Upload
                        </div>
                      </>
                    )}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER SPLIT PREVIEW */}
      <section className="border-t border-b border-hairline bg-cream/50 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <div
                className={`relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-hairline ${
                  BUSINESS.owner.portraitSrc
                    ? "bg-cream"
                    : "bg-gradient-to-b from-ivory to-sand/60 p-8 text-center"
                }`}
              >
                {BUSINESS.owner.portraitSrc ? (
                  <Image
                    src={BUSINESS.owner.portraitSrc}
                    alt={BUSINESS.owner.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] text-champagne-dark uppercase">
                      <span>Founder Portrait</span>
                      <span>Est. {BUSINESS.establishedYear}</span>
                    </div>
                    <div className="my-auto flex flex-col items-center">
                      <span className="flex h-20 w-20 items-center justify-center border border-champagne/50 font-serif text-3xl text-espresso">
                        AV
                      </span>
                      <p className="mt-6 font-serif text-3xl font-light text-espresso">
                        {BUSINESS.owner.name}
                      </p>
                      <p className="mt-1.5 text-[11px] tracking-[0.2em] text-champagne-dark uppercase">
                        {BUSINESS.owner.training}
                      </p>
                      <p className="mt-4 max-w-xs text-xs leading-relaxed text-taupe">
                        Portrait placeholder — save your mother&apos;s photo at{" "}
                        <code className="bg-ivory px-1 py-0.5 text-[11px]">
                          public/images/real/anju-verma.jpg
                        </code>{" "}
                        to display it here.
                      </p>
                    </div>
                    <div className="border-t border-hairline pt-3 text-[10px] tracking-[0.2em] text-taupe uppercase">
                      Be Beautiful Make Up Studio
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <SectionHeading
                eyebrow="Meet the Founder"
                title={BUSINESS.owner.name}
                description={BUSINESS.owner.googleDescriptionQuote}
              />

              <blockquote className="mt-7 border-l-2 border-champagne pl-6 font-serif text-2xl font-light italic leading-relaxed text-espresso/90">
                {BUSINESS.owner.personalMessage}
              </blockquote>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-espresso bg-espresso px-7 py-3.5 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-champagne-dark hover:bg-champagne-dark"
                >
                  About the Studio
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-xs tracking-[0.14em] text-taupe uppercase">
                  {BUSINESS.owner.training} · {BUSINESS.address.line2}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* G. WHY CHOOSE US */}
      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Built on Trust, Care & Consistency"
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-12 border-t border-hairline pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 70}>
                <div>
                  <p className="font-serif text-3xl font-light text-champagne">
                    {item.number}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl font-normal text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. VERIFIED CUSTOMER TESTIMONIALS */}
      <section className="border-t border-hairline bg-cream/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Verified Reviews"
                title="Kind Words from Our Clients"
                description="Authentic reviews quoted directly from the studio's Google and Justdial profiles — never fabricated."
              />
              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS.ratings.google.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-hairline bg-ivory px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase hover:border-champagne"
                >
                  <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
                  Google {BUSINESS.ratings.google.score} ({BUSINESS.ratings.google.count})
                </a>
                <a
                  href={BUSINESS.ratings.justdial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-hairline bg-ivory px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-espresso uppercase hover:border-champagne"
                >
                  <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
                  Justdial {BUSINESS.ratings.justdial.score} ({BUSINESS.ratings.justdial.count})
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featuredTestimonials.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 60}>
                <figure className="flex h-full flex-col justify-between border border-hairline bg-ivory p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-medium tracking-[0.2em] text-champagne-dark uppercase">
                        {item.source} Review
                        {item.badge ? ` · ${item.badge}` : ""}
                      </span>
                      {item.rating && (
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-champagne text-champagne"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <blockquote className="mt-5 font-serif text-2xl font-light leading-relaxed text-espresso">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-hairline pt-4">
                    <p className="text-sm font-medium text-espresso">
                      {item.author}
                    </p>
                    {item.serviceTag ? (
                      <p className="mt-0.5 text-xs text-taupe">
                        {item.serviceTag}
                      </p>
                    ) : (
                      item.dateLabel && (
                        <p className="mt-0.5 text-xs text-taupe-light">
                          {item.dateLabel}
                        </p>
                      )
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* I. FINAL WHATSAPP BOOKING CTA */}
      <section className="relative overflow-hidden bg-espresso py-20 text-ivory lg:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          aria-hidden="true"
        >
          <Image
            src="/images/skincare-ritual.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-[11px] font-medium tracking-[0.26em] text-champagne-light uppercase">
              Appointments & Enquiries
            </p>
            <h2 className="mt-5 font-serif text-4xl font-light leading-[1.15] text-ivory sm:text-5xl lg:text-6xl">
              Reserve Your Moment at{" "}
              <span className="italic text-sand">{BUSINESS.shortName}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-sand/80">
              Message us directly on WhatsApp to check slot availability,
              confirm final service rates, or enquire about bridal bookings —
              open all 7 days from 11:00 AM to 8:00 PM.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.appointment)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-champagne-light px-8 py-4 text-[11px] font-semibold tracking-[0.2em] text-obsidian uppercase transition-colors hover:bg-ivory"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                Book on WhatsApp
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 border border-ivory/40 px-8 py-4 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-ivory hover:bg-ivory hover:text-obsidian"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.secondaryPhoneHref}
                className="inline-flex items-center gap-2 border border-ivory/40 px-8 py-4 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:border-ivory hover:bg-ivory hover:text-obsidian"
              >
                Call {BUSINESS.secondaryPhoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
