"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cog,
  Fuel,
  Gauge,
  Car,
  Calendar,
  Palette,
  Armchair,
  Globe2,
  Check,
  ArrowRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatMileage, formatTzs, type Vehicle } from "@/lib/data";
import { useEnquiryStore } from "@/lib/enquiry-store";
import { EASE } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

const AVAILABILITY_STYLES: Record<Vehicle["availability"], string> = {
  Available: "bg-brand text-white",
  Reserved: "bg-white text-navy border border-navy/15",
  "Import Option": "bg-navy text-white",
};

interface VehicleDetailDialogProps {
  vehicle: Vehicle | null;
  open: boolean;
  onClose: () => void;
}

/**
 * Phase 1: full vehicle details in a dialog, driven by frontend sample data.
 * Phase 2: details will be fetched from /api/vehicles/[id].
 */
export function VehicleDetailDialog({ vehicle, open, onClose }: VehicleDetailDialogProps) {
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);
  const reduced = useReducedMotion();

  const handleEnquire = () => {
    onClose();
    openEnquiry();
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-xl border-none bg-white p-0 sm:max-w-2xl sm:rounded-lg">
        {vehicle ? (
          <div className="max-h-[85vh] overflow-y-auto">
            {/* Vehicle photograph */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-deep">
              <Image
                src={vehicle.image}
                alt={vehicle.alt}
                fill
                sizes="(max-width: 640px) 100vw, 672px"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-navy-deep/20"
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

            <div className="p-6 sm:p-8">
              <DialogHeader className="space-y-1.5 text-left">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand">
                  {vehicle.make}
                </p>
                <DialogTitle className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                  {vehicle.model}{" "}
                  <span className="font-semibold text-muted-foreground">· {vehicle.year}</span>
                </DialogTitle>
                <DialogDescription className="text-base leading-relaxed text-muted-foreground">
                  {vehicle.description}
                </DialogDescription>
              </DialogHeader>

              {/* Price + key facts */}
              <motion.div
                initial={reduced ? undefined : { opacity: 0, y: 16 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-6 rounded-md border border-border bg-secondary/60 p-5"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Price
                    </p>
                    <p className="mt-1 text-2xl font-extrabold tracking-tight text-navy">
                      {formatTzs(vehicle.priceTzs)}
                    </p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy/60">
                    {vehicle.bodyType}
                  </p>
                </div>

                {/* Full specification grid */}
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
                  <SpecItem
                    icon={<Calendar className="h-3.5 w-3.5" aria-hidden />}
                    label="Year"
                    value={String(vehicle.year)}
                  />
                  <SpecItem
                    icon={<Cog className="h-3.5 w-3.5" aria-hidden />}
                    label="Transmission"
                    value={vehicle.transmission}
                  />
                  <SpecItem
                    icon={<Fuel className="h-3.5 w-3.5" aria-hidden />}
                    label="Fuel Type"
                    value={vehicle.fuel}
                  />
                  <SpecItem
                    icon={<Gauge className="h-3.5 w-3.5" aria-hidden />}
                    label="Mileage"
                    value={formatMileage(vehicle.mileageKm)}
                  />
                  <SpecItem
                    icon={<Car className="h-3.5 w-3.5" aria-hidden />}
                    label="Engine"
                    value={vehicle.engine}
                  />
                  <SpecItem
                    icon={<Car className="h-3.5 w-3.5" aria-hidden />}
                    label="Drive"
                    value={vehicle.drive}
                  />
                  <SpecItem
                    icon={<Armchair className="h-3.5 w-3.5" aria-hidden />}
                    label="Seats"
                    value={String(vehicle.seats)}
                  />
                  <SpecItem
                    icon={<Palette className="h-3.5 w-3.5" aria-hidden />}
                    label="Exterior Colour"
                    value={vehicle.exteriorColor}
                  />
                  <SpecItem
                    icon={<Globe2 className="h-3.5 w-3.5" aria-hidden />}
                    label="Source Market"
                    value={vehicle.sourceMarket}
                  />
                </dl>
              </motion.div>

              {/* Features */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-navy">
                  Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {vehicle.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-sm font-medium text-navy/80"
                    >
                      <span
                        aria-hidden
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent"
                      >
                        <Check className="h-3 w-3 text-brand" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Enquiry CTA */}
              <div className="mt-7 border-t border-border pt-6">
                <button
                  onClick={handleEnquire}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_8px_30px_rgba(8,127,184,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                >
                  Enquire About This Car
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Our team will get back to you with next steps and current availability.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function SpecItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-navy/60">
        {icon}
        {label}
      </dt>
      <dd className="text-sm font-bold text-navy">{value}</dd>
    </div>
  );
}
