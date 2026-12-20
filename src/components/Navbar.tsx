"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import {
  BUSINESS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/data/business";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const bookUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.appointment);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-hairline bg-ivory/95 backdrop-blur-md"
            : "border-b border-hairline/50 bg-ivory/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo / Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label={`${BUSINESS.name} — Home`}
          >
            <span className="flex h-10 w-10 items-center justify-center border border-champagne/60 font-serif text-base tracking-[0.12em] text-espresso transition-colors group-hover:border-espresso group-hover:bg-espresso group-hover:text-ivory">
              {BUSINESS.monogram}
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-medium tracking-[0.04em] text-espresso sm:text-[22px]">
                {BUSINESS.shortName}
              </span>
              <span className="mt-1 text-[9.5px] font-medium tracking-[0.26em] text-taupe uppercase">
                Make Up Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[11.5px] font-medium tracking-[0.18em] uppercase transition-colors ${
                  isActive(link.href)
                    ? "text-espresso"
                    : "text-taupe hover:text-espresso"
                }`}
              >
                {link.label}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-px bg-champagne transition-transform duration-300 ${
                    isActive(link.href) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center lg:flex">
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-espresso bg-espresso px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-ivory uppercase transition-colors hover:border-champagne-dark hover:bg-champagne-dark"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline text-espresso transition-colors hover:border-champagne lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-obsidian/45 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 flex h-full w-full max-w-sm flex-col justify-between bg-ivory px-7 py-6 shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-hairline pb-5">
              <div>
                <p className="font-serif text-xl font-medium text-espresso">
                  {BUSINESS.shortName}
                </p>
                <p className="text-[9.5px] tracking-[0.24em] text-taupe uppercase">
                  Make Up Studio · Kanpur
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center border border-hairline text-espresso"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="mt-8 flex flex-col divide-y divide-hairline/70"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-4 font-serif text-2xl transition-colors ${
                    isActive(link.href)
                      ? "text-champagne-dark"
                      : "text-espresso hover:text-champagne-dark"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans tracking-[0.2em] text-taupe-light">
                    →
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-hairline pt-6">
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 bg-espresso px-5 py-3.5 text-[11.5px] font-medium tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-champagne-dark"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
              Book on WhatsApp
            </a>
            <div className="mt-4 flex flex-col gap-1.5 text-xs text-taupe">
              <span>{BUSINESS.hours.short}</span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {BUSINESS.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="font-medium text-espresso hover:text-champagne-dark"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
