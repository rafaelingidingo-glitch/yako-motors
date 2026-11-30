"use client";

import { MapPin, Instagram, ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS, whatsappLink } from "@/lib/data";
import { useEnquiryStore } from "@/lib/enquiry-store";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn } from "@/components/motion-primitives";

export function ContactSection() {
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);

  return (
    <section id="contact" className="scroll-mt-20 bg-white pb-24 pt-16 sm:pt-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Find Your Next Car."
          description="Looking for a vehicle or interested in importing one? Get in touch with Yako Motors."
        />

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Location card */}
          <FadeIn>
            <div className="flex h-full flex-col rounded-md border border-border p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-[0_14px_40px_rgba(18,51,74,0.08)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent">
                <MapPin className="h-5 w-5 text-brand" aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-extrabold tracking-tight text-navy">
                Visit Us
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {BUSINESS.location}
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-navy/50">
                Kawe Maringo · Dar es Salaam
              </p>
            </div>
          </FadeIn>

          {/* WhatsApp card */}
          <FadeIn delay={0.05}>
            <div className="flex h-full flex-col rounded-md border border-border p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-[0_14px_40px_rgba(18,51,74,0.08)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent">
                <MessageCircle className="h-5 w-5 text-brand" aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-extrabold tracking-tight text-navy">
                Chat With Us
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                Message us on WhatsApp for quick responses on available vehicles and imports.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition-colors hover:text-brand-dark"
                aria-label={`Chat with Yako Motors on WhatsApp: ${BUSINESS.whatsappNumber}`}
              >
                {BUSINESS.whatsappNumber}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </FadeIn>

          {/* Instagram card */}
          <FadeIn delay={0.1} className="sm:col-span-2 lg:col-span-1">
            <div className="flex h-full flex-col rounded-md border border-border p-6 transition-all duration-300 hover:border-brand/40 hover:shadow-[0_14px_40px_rgba(18,51,74,0.08)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent">
                <Instagram className="h-5 w-5 text-brand" aria-hidden />
              </span>
              <h3 className="mt-5 text-base font-extrabold tracking-tight text-navy">
                Follow Us
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                See our latest arrivals and available vehicles on Instagram.
              </p>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition-colors hover:text-brand-dark"
              >
                {BUSINESS.instagramHandle}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Enquiry CTA */}
        <FadeIn delay={0.15} className="mt-10 text-center">
          <div className="rounded-md border border-border bg-secondary/60 px-6 py-10 sm:px-10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy">
              <MessageCircle className="h-5 w-5 text-white" aria-hidden />
            </span>
            <h3 className="mt-4 text-xl font-extrabold tracking-tight text-navy">
              Ready to Talk Cars?
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Send us your enquiry or start a WhatsApp chat and our team will help
              you find or import the vehicle you are looking for.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => openEnquiry()}
                className="group inline-flex h-12 items-center gap-2 rounded-sm bg-brand px-8 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_8px_30px_rgba(8,127,184,0.35)]"
              >
                Contact Enquiry
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </button>
              <a
                href={whatsappLink("Hello Yako Motors, I would like to enquire about a vehicle.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-sm border border-navy px-8 text-sm font-bold tracking-wide text-navy transition-all duration-300 hover:bg-navy hover:text-white"
              >
                <MessageCircle
                  className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                  aria-hidden
                />
                WhatsApp Us
              </a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              WhatsApp: {BUSINESS.whatsappNumber} · We respond during business hours.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
