"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { BUSINESS, whatsappLink, NAV_ITEMS, SAMPLE_VEHICLES, IMPORT_DESTINATIONS } from "@/lib/data";
import { useEnquiryStore } from "@/lib/enquiry-store";

export function Footer() {
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <div className="inline-flex rounded-md bg-white p-2.5">
              <Image
                src="/images/yako-logo.png"
                alt="Yako Motors logo"
                width={160}
                height={44}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Yako Motors helps you buy and import your preferred vehicles from
              Japan, South Africa, Singapore and the United Kingdom — with a
              straightforward, informed journey.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-3.5 py-2 text-xs font-bold tracking-wide text-white transition-colors hover:border-brand-light hover:text-brand-light"
                aria-label={`Yako Motors on Instagram: ${BUSINESS.instagramHandle}`}
              >
                <Instagram className="h-4 w-4" aria-hidden />
                {BUSINESS.instagramHandle}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-3.5 py-2 text-xs font-bold tracking-wide text-white transition-colors hover:border-brand-light hover:text-brand-light"
                aria-label={`Chat with Yako Motors on WhatsApp: ${BUSINESS.whatsappNumber}`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp {BUSINESS.whatsappNumber}
              </a>
            </div>
          </div>

          {/* Quick navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={() => openEnquiry()}
                  className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  Import Enquiry
                </button>
              </li>
            </ul>
          </nav>

          {/* Vehicles */}
          <nav aria-label="Vehicle links">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">
              Vehicles
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SAMPLE_VEHICLES.slice(0, 5).map((vehicle) => (
                <li key={vehicle.id}>
                  <Link
                    href={`/vehicles/${vehicle.id}`}
                    className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    {vehicle.make === "Land Rover" ? vehicle.model : `${vehicle.make} ${vehicle.model}`}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Import services + location */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">
              Import Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {IMPORT_DESTINATIONS.map((destination) => (
                <li key={destination.country}>
                  <button
                    onClick={() => openEnquiry(destination.country)}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    Import from {destination.country}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-start gap-2.5 text-sm text-white/65">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden />
              <span>{BUSINESS.location}</span>
            </div>
            <p className="mt-4 text-xs text-white/45">
              Subscribe to our newsletter for new arrivals and offers.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-white/50">
            © {year} Yako Motors. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Motor Vehicle Company · {BUSINESS.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
