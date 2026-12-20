import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Star } from "lucide-react";
import {
  BUSINESS,
  WHATSAPP_MESSAGES,
  WHY_CHOOSE_US,
  buildWhatsAppUrl,
} from "@/data/business";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: `About ${BUSINESS.owner.name}`,
  description: `Meet ${BUSINESS.owner.name} (${BUSINESS.owner.training}), founder of ${BUSINESS.name} in Civil Lines, Kanpur — established in ${BUSINESS.establishedYear}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* Page Header */}
      <section className="border-b border-hairline bg-cream/60 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Our Story"
            title={`About ${BUSINESS.name}`}
            description={`A personal beauty salon in Civil Lines, Kanpur — founded by ${BUSINESS.owner.name} (${BUSINESS.owner.training}) and welcoming clients since ${BUSINESS.establishedYear}.`}
          />
        </div>
      </section>

      {/* Personal Split Layout */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Side */}
          <div className="lg:col-span-5">
            <Reveal>
              <div
                className={`relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-hairline ${
                  BUSINESS.owner.portraitSrc
                    ? "bg-cream"
                    : "bg-gradient-to-b from-cream to-sand/65 p-8 text-center"
                }`}
              >
                {BUSINESS.owner.portraitSrc ? (
                  <Image
                    src={BUSINESS.owner.portraitSrc}
                    alt={BUSINESS.owner.portraitAlt}
                    fill
                    preload
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] text-champagne-dark uppercase">
                      <span>Founder Portrait</span>
                      <span>Civil Lines</span>
                    </div>
                    <div className="my-auto flex flex-col items-center">
                      <span className="flex h-24 w-24 items-center justify-center border border-champagne/50 font-serif text-4xl font-light text-espresso">
                        AV
                      </span>
                      <p className="mt-6 font-serif text-3xl font-light text-espresso">
                        {BUSINESS.owner.name}
                      </p>
                      <p className="mt-1.5 text-[11px] tracking-[0.2em] text-champagne-dark uppercase">
                        {BUSINESS.owner.role}
                      </p>
                      <p className="mt-5 max-w-xs text-xs leading-relaxed text-taupe">
                        To display your mother&apos;s real photograph here, place
                        it at{" "}
                        <code className="bg-ivory px-1.5 py-0.5 text-[11px] text-espresso">
                          public/images/real/anju-verma.jpg
                        </code>{" "}
                        and set{" "}
                        <code className="bg-ivory px-1.5 py-0.5 text-[11px] text-espresso">
                          portraitSrc
                        </code>{" "}
                        in <code className="bg-ivory px-1.5 py-0.5 text-[11px]">src/data/business.ts</code>.
                      </p>
                    </div>
                    <div className="border-t border-hairline pt-3 text-[10px] tracking-[0.2em] text-taupe uppercase">
                      {BUSINESS.owner.training}
                    </div>
                  </>
                )}
              </div>

              {/* Quick Verified Facts Card */}
              <div className="mt-6 border border-hairline bg-cream/40 p-6">
                <p className="text-[10.5px] font-medium tracking-[0.22em] text-champagne-dark uppercase">
                  Verified Studio Facts
                </p>
                <dl className="mt-4 divide-y divide-hairline text-sm">
                  <div className="flex justify-between py-2.5">
                    <dt className="text-taupe">Founder</dt>
                    <dd className="font-medium text-espresso">
                      {BUSINESS.owner.name}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-taupe">Training</dt>
                    <dd className="font-medium text-espresso">VLCC</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-taupe">Established</dt>
                    <dd className="font-medium text-espresso">
                      {BUSINESS.establishedYear}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-taupe">Hours</dt>
                    <dd className="font-medium text-espresso">
                      {BUSINESS.hours.short}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-taupe">Ratings</dt>
                    <dd className="inline-flex items-center gap-1 font-medium text-espresso">
                      <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
                      5.0 (Google & Justdial)
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Story Side */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <p className="text-[11px] font-medium tracking-[0.22em] text-champagne-dark uppercase">
                Founder&apos;s Note & Journey
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-espresso sm:text-5xl">
                Personal Care, Built Over Years of Trust
              </h2>

              <div className="mt-7 space-y-5 text-[15.5px] leading-[1.85] text-taupe">
                {BUSINESS.owner.storyParagraphs.map((para, i) => {
                  const isPlaceholder = para.startsWith("[");
                  return (
                    <p
                      key={i}
                      className={
                        isPlaceholder
                          ? "border-l-2 border-dashed border-champagne bg-cream/60 px-5 py-4 text-sm italic text-taupe"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-b border-hairline py-8">
                <p className="text-[10.5px] font-medium tracking-[0.22em] text-champagne-dark uppercase">
                  Studio Philosophy
                </p>
                <p className="mt-3 font-serif text-3xl font-light leading-snug text-espresso">
                  {BUSINESS.owner.philosophy}
                </p>
              </div>

              <div className="mt-10">
                <p className="text-[10.5px] font-medium tracking-[0.22em] text-champagne-dark uppercase">
                  A Warm Message to Our Clients
                </p>
                <p className="mt-4 font-serif text-2xl font-light italic text-espresso/90">
                  {BUSINESS.owner.signOff}
                </p>
                <p className="mt-1.5 text-base font-medium text-espresso">
                  {BUSINESS.owner.name}
                </p>
                <p className="text-xs tracking-[0.14em] text-taupe uppercase">
                  Founder – {BUSINESS.name}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.appointment)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-espresso px-7 py-4 text-[11px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-champagne-dark"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                  Book an Appointment
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border border-espresso px-7 py-4 text-[11px] font-medium tracking-[0.2em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-ivory"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strengths Strip */}
      <section className="border-t border-hairline bg-cream/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.number} className="border-t border-champagne/45 pt-5">
                <p className="font-serif text-2xl text-champagne">
                  {item.number}
                </p>
                <h3 className="mt-3 font-serif text-xl text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
