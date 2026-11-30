import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Cog,
  Fuel,
  Gauge,
  Car,
  Armchair,
  Palette,
  Globe2,
  Check,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { SAMPLE_VEHICLES, BUSINESS, formatMileage, formatTzs, whatsappLink, type Vehicle } from "@/lib/data";
import { VehicleCard } from "@/components/VehicleCard";
import { EnquireButton } from "@/components/EnquireButton";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImportEnquiryDialog } from "@/components/ImportEnquiryDialog";
import { cn } from "@/lib/utils";

const AVAILABILITY_STYLES: Record<Vehicle["availability"], string> = {
  Available: "bg-brand text-white",
  Reserved: "bg-white text-navy border border-navy/15",
  "Import Option": "bg-navy text-white",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SAMPLE_VEHICLES.map((vehicle) => ({ id: vehicle.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const vehicle = SAMPLE_VEHICLES.find((v) => v.id === id);
  if (!vehicle) return { title: "Vehicle Not Found" };

  const name = `${vehicle.make} ${vehicle.model} ${vehicle.year}`;
  return {
    title: `${name} — ${formatTzs(vehicle.priceTzs)}`,
    description: vehicle.description,
    openGraph: {
      title: `${name} | Yako Motors`,
      description: vehicle.description,
      images: [{ url: vehicle.image, alt: vehicle.alt }],
    },
  };
}

/**
 * Pick three other vehicles to suggest: prefer the same body type,
 * then the same source market, then the remaining inventory.
 */
function getSuggestions(current: Vehicle): Vehicle[] {
  const others = SAMPLE_VEHICLES.filter((v) => v.id !== current.id);
  const score = (v: Vehicle) =>
    (v.bodyType === current.bodyType ? 2 : 0) + (v.sourceMarket === current.sourceMarket ? 1 : 0);
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, 3);
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const vehicle = SAMPLE_VEHICLES.find((v) => v.id === id);
  if (!vehicle) notFound();

  const vehicleName = `${vehicle.make} ${vehicle.model}`;
  const suggestions = getSuggestions(vehicle);

  const specs = [
    { icon: Calendar, label: "Year", value: String(vehicle.year) },
    { icon: Cog, label: "Transmission", value: vehicle.transmission },
    { icon: Fuel, label: "Fuel Type", value: vehicle.fuel },
    { icon: Gauge, label: "Mileage", value: formatMileage(vehicle.mileageKm) },
    { icon: Car, label: "Engine", value: vehicle.engine },
    { icon: Car, label: "Drive", value: vehicle.drive },
    { icon: Armchair, label: "Seats", value: String(vehicle.seats) },
    { icon: Palette, label: "Exterior Colour", value: vehicle.exteriorColor },
    { icon: Globe2, label: "Source Market", value: vehicle.sourceMarket },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Page header */}
        <section className="border-b border-border bg-secondary/60 pt-24 pb-10 sm:pt-28 lg:pt-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#vehicles"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy/70 transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to Vehicles
            </Link>
            <nav aria-label="Breadcrumb" className="mt-4">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                <li>
                  <Link href="/" className="transition-colors hover:text-brand">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/#vehicles" className="transition-colors hover:text-brand">
                    Vehicles
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="font-bold text-navy" aria-current="page">
                  {vehicleName} {vehicle.year}
                </li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Vehicle details */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
              {/* Photograph */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted lg:aspect-[16/11]">
                <Image
                  src={vehicle.image}
                  alt={vehicle.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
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

              {/* Summary panel */}
              <div className="flex flex-col">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  {vehicle.make}
                </p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                  {vehicle.model}{" "}
                  <span className="font-semibold text-muted-foreground">· {vehicle.year}</span>
                </h1>

                <div className="mt-5 border-y border-border py-5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Price
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tracking-tight text-navy">
                    {formatTzs(vehicle.priceTzs)}
                  </p>
                </div>

                {/* Key specs */}
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
                  {specs.slice(0, 4).map((spec) => (
                    <div key={spec.label} className="flex flex-col gap-1">
                      <dt className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-navy/60">
                        <spec.icon className="h-3.5 w-3.5" aria-hidden />
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-bold text-navy">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <EnquireButton vehicleName={vehicleName} />
                  <a
                    href={whatsappLink(
                      `Hello Yako Motors, I am interested in the ${vehicleName} ${vehicle.year} listed at ${formatTzs(vehicle.priceTzs)}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-navy text-sm font-bold tracking-wide text-navy transition-all duration-300 hover:bg-navy hover:text-white"
                    aria-label={`Chat with Yako Motors on WhatsApp about the ${vehicleName}`}
                  >
                    <MessageCircle
                      className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden
                    />
                    Chat on WhatsApp
                  </a>
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    WhatsApp: {BUSINESS.whatsappNumber}
                  </p>
                </div>

                <div className="mt-6 flex items-start gap-2.5 rounded-sm bg-secondary/70 px-4 py-3 text-sm text-navy/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  <span>
                    View this vehicle or discuss your import with us —{" "}
                    <span className="font-semibold text-navy">{BUSINESS.location}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Overview + full specification */}
            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                  About This Vehicle
                </h2>
                <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                  {vehicle.description}
                </p>

                <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-navy">
                  Features
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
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

              {/* Full specification card */}
              <aside className="h-fit rounded-md border border-border bg-secondary/60 p-6">
                <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-navy">
                  Full Specification
                </h2>
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5">
                  {specs.map((spec) => (
                    <div key={spec.label} className="flex flex-col gap-1">
                      <dt className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-navy/60">
                        <spec.icon className="h-3.5 w-3.5" aria-hidden />
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-bold text-navy">{spec.value}</dd>
                    </div>
                  ))}
                  <div className="flex flex-col gap-1">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-navy/60">
                      Body Type
                    </dt>
                    <dd className="text-sm font-bold text-navy">{vehicle.bodyType}</dd>
                  </div>
                  <div className="flex flex-col gap-1">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-navy/60">
                      Availability
                    </dt>
                    <dd className="text-sm font-bold text-navy">{vehicle.availability}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* Suggestions */}
        <section
          className="border-t border-border bg-secondary/50 py-16 sm:py-20"
          aria-labelledby="suggestions-heading"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  Keep Exploring
                </p>
                <h2
                  id="suggestions-heading"
                  className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl"
                >
                  You May Also Like.
                </h2>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  Other vehicles from our collection you might be interested in.
                </p>
              </div>
              <Link
                href="/#vehicles"
                className="group inline-flex h-11 items-center gap-2 rounded-sm border border-navy px-5 text-sm font-bold tracking-wide text-navy transition-all duration-300 hover:bg-navy hover:text-white"
              >
                View All Vehicles
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {suggestions.map((suggested) => (
                <VehicleCard key={suggested.id} vehicle={suggested} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ImportEnquiryDialog />
    </div>
  );
}
