"use client";

import Image from "next/image";
import { MapPin, Instagram, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/data";
import { FadeIn } from "@/components/motion-primitives";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Editorial image */}
          <FadeIn>
            <div className="relative overflow-hidden rounded-md">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/about.jpg"
                  alt="White Range Rover parked inside a clean vehicle showroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden
                className="absolute inset-y-0 left-0 w-1.5 bg-brand"
              />
              <div className="absolute bottom-4 left-4 rounded-sm bg-white/95 px-4 py-2 shadow-sm backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
                  Yako Motors
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Copy */}
          <FadeIn delay={0.15}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-brand">
              About Us
            </p>
            <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Driven by Your Next Journey.
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Yako Motors makes it easier to find and import your preferred vehicle
              from international markets. We are focused on helping customers
              discover the right car and making their vehicle-buying journey
              straightforward.
            </p>

            <dl className="mt-8 space-y-4 border-t border-border pt-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent">
                  <MapPin className="h-4.5 w-4.5 text-brand" aria-hidden />
                </span>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-navy/60">
                    Location
                  </dt>
                  <dd className="text-sm font-semibold text-navy">{BUSINESS.location}</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-accent">
                  <Instagram className="h-4.5 w-4.5 text-brand" aria-hidden />
                </span>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-navy/60">
                    Instagram
                  </dt>
                  <dd>
                    <a
                      href={BUSINESS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                    >
                      {BUSINESS.instagramHandle}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex h-12 items-center gap-2 rounded-sm bg-navy px-7 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-navy-deep"
            >
              Discover Yako Motors
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
