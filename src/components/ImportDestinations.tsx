"use client";

import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { IMPORT_DESTINATIONS } from "@/lib/data";
import { useEnquiryStore } from "@/lib/enquiry-store";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion-primitives";

export function ImportDestinations() {
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);

  return (
    <section id="import-services" className="scroll-mt-20 bg-navy py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="International Import Services"
          title="Your Car, From Anywhere."
          description="Tell us the car you want. We help you source and import it from international markets."
        />

        <StaggerContainer
          stagger={0.1}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {IMPORT_DESTINATIONS.map((destination) => (
            <StaggerItem key={destination.country}>
              <button
                onClick={() => openEnquiry(destination.country)}
                className="group relative block w-full overflow-hidden rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
                aria-label={`Import a car from ${destination.country}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={destination.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-navy-deep/10 transition-colors duration-500 group-hover:via-navy/55"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-light">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                    Import From
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                    {destination.country}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-white/75">
                    {destination.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 opacity-90 transition-all duration-500 lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-32 lg:group-hover:opacity-100">
                    {destination.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                    Start Import
                    <ArrowRight
                      className="h-4 w-4 text-brand-light transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-12 text-center" delay={0.1}>
          <button
            onClick={() => openEnquiry()}
            className="group inline-flex h-12 items-center gap-2 rounded-sm bg-brand px-8 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_8px_30px_rgba(8,127,184,0.4)]"
          >
            Import Your Car
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
