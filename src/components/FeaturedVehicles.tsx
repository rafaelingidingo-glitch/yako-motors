"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, RotateCcw, SlidersHorizontal, CarFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SAMPLE_VEHICLES,
  VEHICLE_BRANDS,
  VEHICLE_BODY_TYPES,
  type Vehicle,
} from "@/lib/data";
import { VehicleCard } from "@/components/VehicleCard";
import { VehicleDetailDialog } from "@/components/VehicleDetailDialog";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerContainer } from "@/components/motion-primitives";

const PRICE_RANGES = [
  { label: "Any Price", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Up to TZS 120M", min: 0, max: 120_000_000 },
  { label: "TZS 120M – 180M", min: 120_000_000, max: 180_000_000 },
  { label: "TZS 180M – 250M", min: 180_000_000, max: 250_000_000 },
  { label: "TZS 250M+", min: 250_000_000, max: Number.POSITIVE_INFINITY },
];

const INITIAL_FILTERS = {
  query: "",
  brand: "All Brands",
  bodyType: "All Body Types",
  priceRange: "0",
};

export function FeaturedVehicles() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);

  const filtered: Vehicle[] = useMemo(() => {
    const range = PRICE_RANGES[Number(filters.priceRange)] ?? PRICE_RANGES[0];
    const query = filters.query.trim().toLowerCase();
    return SAMPLE_VEHICLES.filter((v) => {
      if (query) {
        const haystack = `${v.make} ${v.model} ${v.year}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (filters.brand !== "All Brands" && v.make !== filters.brand) return false;
      if (filters.bodyType !== "All Body Types" && v.bodyType !== filters.bodyType) return false;
      if (v.priceTzs < range.min || v.priceTzs > range.max) return false;
      return true;
    });
  }, [filters]);

  const hasActiveFilters =
    filters.query !== "" ||
    filters.brand !== "All Brands" ||
    filters.bodyType !== "All Body Types" ||
    filters.priceRange !== "0";

  return (
    <section id="vehicles" className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Vehicle Collection"
          title="Find Your Next Drive."
          description="Explore quality vehicles selected to match your lifestyle."
        />

        {/* Search / filter bar */}
        <div className="mt-12 rounded-md border border-border bg-secondary/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                type="search"
                value={filters.query}
                onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                placeholder="Search by vehicle name..."
                aria-label="Search vehicles by name"
                className="h-11 border-border bg-white pl-10 text-sm focus-visible:ring-brand"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters((v) => !v)}
              className="h-11 gap-2 border-border bg-white px-4 font-semibold text-navy hover:border-brand hover:text-brand"
              aria-expanded={showFilters}
              aria-controls="vehicle-filters"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>

          <AnimatePresence initial={false}>
            {showFilters ? (
              <motion.div
                id="vehicle-filters"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-navy/70">
                      Brand
                    </label>
                    <Select
                      value={filters.brand}
                      onValueChange={(v) => setFilters((f) => ({ ...f, brand: v }))}
                    >
                      <SelectTrigger className="h-11 w-full bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All Brands">All Brands</SelectItem>
                        {VEHICLE_BRANDS.map((brand) => (
                          <SelectItem key={brand} value={brand}>
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-navy/70">
                      Body Type
                    </label>
                    <Select
                      value={filters.bodyType}
                      onValueChange={(v) => setFilters((f) => ({ ...f, bodyType: v }))}
                    >
                      <SelectTrigger className="h-11 w-full bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All Body Types">All Body Types</SelectItem>
                        {VEHICLE_BODY_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-navy/70">
                      Price Range
                    </label>
                    <Select
                      value={filters.priceRange}
                      onValueChange={(v) => setFilters((f) => ({ ...f, priceRange: v }))}
                    >
                      <SelectTrigger className="h-11 w-full bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {PRICE_RANGES.map((range, index) => (
                          <SelectItem key={range.label} value={String(index)}>
                            {range.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
              Showing{" "}
              <span className="font-bold text-navy">{filtered.length}</span> of{" "}
              {SAMPLE_VEHICLES.length} vehicles
            </p>
            {hasActiveFilters ? (
              <button
                onClick={() => setFilters(INITIAL_FILTERS)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand transition-colors hover:text-brand-dark"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                Clear Filters
              </button>
            ) : null}
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <StaggerContainer
            stagger={0.08}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={setDetailVehicle}
              />
            ))}
          </StaggerContainer>
        ) : (
          <div className="mt-10 flex flex-col items-center gap-4 rounded-md border border-dashed border-border bg-secondary/50 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <CarFront className="h-7 w-7 text-brand" aria-hidden />
            </span>
            <div>
              <p className="text-lg font-extrabold text-navy">No vehicles match your filters</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search — or ask us to import exactly what you want.
              </p>
            </div>
            <button
              onClick={() => setFilters(INITIAL_FILTERS)}
              className="inline-flex h-10 items-center rounded-sm bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="group inline-flex h-12 items-center gap-2 rounded-sm border border-navy px-7 text-sm font-bold tracking-wide text-navy transition-all duration-300 hover:bg-navy hover:text-white"
          >
            View All Vehicles
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
          <p className="mt-3 text-xs text-muted-foreground">
            This is a selection of sample listings. Contact us for the full inventory.
          </p>
        </div>
      </div>

      {/* Vehicle details dialog */}
      <VehicleDetailDialog
        vehicle={detailVehicle}
        open={detailVehicle !== null}
        onClose={() => setDetailVehicle(null)}
      />
    </section>
  );
}
