"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Car } from "lucide-react";
import { formatMileage, formatTzs, type Vehicle } from "@/lib/data";
import { useEnquiryStore } from "@/lib/enquiry-store";
import { EASE } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const AVAILABILITY_STYLES: Record<Vehicle["availability"], string> = {
  Available: "bg-brand text-white",
  Reserved: "bg-white text-navy border border-navy/15",
  "Import Option": "bg-navy text-white",
};

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const reduced = useReducedMotion();
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);

  return (
    <motion.article
      variants={
        reduced
          ? undefined
          : {
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
            }
      }
      className="group relative flex flex-col overflow-hidden rounded-md border border-border bg-white transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_18px_45px_rgba(18,51,74,0.12)]"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={vehicle.image}
          alt={vehicle.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "object-cover transition-transform duration-[900ms] ease-out",
            reduced ? "" : "group-hover:scale-[1.06]"
          )}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span
          className={cn(
            "absolute left-4 top-4 rounded-sm px-3 py-1 text-[11px] font-bold uppercase tracking-wider",
            AVAILABILITY_STYLES[vehicle.availability]
          )}
        >
          {vehicle.availability}
        </span>
        <span className="absolute right-4 top-4 rounded-sm bg-navy-deep/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
          {vehicle.sourceMarket}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
          {vehicle.make}
        </p>
        <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-navy sm:text-xl">
          {vehicle.model} <span className="font-semibold text-muted-foreground">· {vehicle.year}</span>
        </h3>

        <ul className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-xs font-medium text-muted-foreground">
          <li className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-navy/60">
              <Car className="h-3 w-3" aria-hidden /> Trans
            </span>
            {vehicle.transmission}
          </li>
          <li className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-navy/60">Fuel</span>
            {vehicle.fuel}
          </li>
          <li className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-navy/60">
              Mileage
            </span>
            {formatMileage(vehicle.mileageKm)}
          </li>
        </ul>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Price
            </p>
            <p className="mt-0.5 text-lg font-extrabold tracking-tight text-navy sm:text-xl">
              {formatTzs(vehicle.priceTzs)}
            </p>
          </div>
          <button
            onClick={() => openEnquiry()}
            className="inline-flex h-10 items-center rounded-sm border border-brand px-4 text-xs font-bold uppercase tracking-wider text-brand transition-colors duration-300 hover:bg-brand hover:text-white"
            aria-label={`Enquire about ${vehicle.make} ${vehicle.model}`}
          >
            View Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
