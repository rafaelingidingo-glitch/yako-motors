export type VehicleAvailability = "Available" | "Reserved" | "Import Option";

export type VehicleBodyType = "SUV" | "Sedan" | "Pickup" | "Hatchback";

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol" | "Diesel" | "Hybrid";
  mileageKm: number;
  priceTzs: number;
  bodyType: VehicleBodyType;
  availability: VehicleAvailability;
  image: string;
  alt: string;
  sourceMarket: string;
}

export interface ImportDestination {
  country: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Vehicles", href: "#vehicles" },
  { label: "Import Services", href: "#import-services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const BUSINESS = {
  name: "Yako Motors",
  category: "Motor Vehicle Company",
  location: "Kawe Maringo, Dar es Salaam, Tanzania",
  instagramHandle: "@magari_yako_tz",
  instagramUrl: "https://www.instagram.com/magari_yako_tz/",
} as const;

/**
 * Sample inventory data for Phase 1 (frontend only).
 * Structured so Phase 2 can replace it with API/database-backed listings.
 */
export const SAMPLE_VEHICLES: Vehicle[] = [
  {
    id: "toyota-land-cruiser-250-2024",
    make: "Toyota",
    model: "Land Cruiser 250",
    year: 2024,
    transmission: "Automatic",
    fuel: "Petrol",
    mileageKm: 8000,
    priceTzs: 165000000,
    bodyType: "SUV",
    availability: "Available",
    image: "/images/fleet-toyota.jpg",
    alt: "Toyota Land Cruiser 250 in sky blue parked on rocky terrain",
    sourceMarket: "Japan",
  },
  {
    id: "mercedes-benz-e220d-2023",
    make: "Mercedes-Benz",
    model: "E 220 d AMG Line",
    year: 2023,
    transmission: "Automatic",
    fuel: "Diesel",
    mileageKm: 12500,
    priceTzs: 128000000,
    bodyType: "Sedan",
    availability: "Available",
    image: "/images/fleet-mercedes.jpg",
    alt: "Silver Mercedes-Benz E-Class sedan driving along a city street",
    sourceMarket: "United Kingdom",
  },
  {
    id: "bmw-x5-2022",
    make: "BMW",
    model: "X5 xDrive40i",
    year: 2022,
    transmission: "Automatic",
    fuel: "Petrol",
    mileageKm: 24000,
    priceTzs: 152000000,
    bodyType: "SUV",
    availability: "Available",
    image: "/images/fleet-bmw.jpg",
    alt: "Dark blue BMW X5 SUV in a minimal studio setting",
    sourceMarket: "Japan",
  },
  {
    id: "range-rover-vogue-2023",
    make: "Land Rover",
    model: "Range Rover Vogue",
    year: 2023,
    transmission: "Automatic",
    fuel: "Petrol",
    mileageKm: 9800,
    priceTzs: 285000000,
    bodyType: "SUV",
    availability: "Reserved",
    image: "/images/fleet-rangerover.jpg",
    alt: "Range Rover Vogue overlooking rolling mountain hills",
    sourceMarket: "United Kingdom",
  },
  {
    id: "lexus-lx600-2022",
    make: "Lexus",
    model: "LX 600",
    year: 2022,
    transmission: "Automatic",
    fuel: "Petrol",
    mileageKm: 18000,
    priceTzs: 235000000,
    bodyType: "SUV",
    availability: "Available",
    image: "/images/fleet-lexus.jpg",
    alt: "Lexus LX 600 luxury SUV in forest green parked on a gravel field",
    sourceMarket: "Japan",
  },
  {
    id: "nissan-patrol-2021",
    make: "Nissan",
    model: "Patrol V8",
    year: 2021,
    transmission: "Automatic",
    fuel: "Petrol",
    mileageKm: 31000,
    priceTzs: 118000000,
    bodyType: "SUV",
    availability: "Import Option",
    image: "/images/fleet-nissan.jpg",
    alt: "Nissan Patrol SUV standing in an arid desert landscape",
    sourceMarket: "South Africa",
  },
];

export const IMPORT_DESTINATIONS: ImportDestination[] = [
  {
    country: "Japan",
    tagline: "Trusted auction-grade vehicles",
    description:
      "Access Japan's extensive used vehicle market, from dependable family cars to premium imports.",
    image: "/images/dest-japan.jpg",
    alt: "Evening street scene in Tokyo, Japan with illuminated signage",
  },
  {
    country: "South Africa",
    tagline: "Right-hand-drive, regional quality",
    description:
      "A regional market with well-maintained vehicles suited to Tanzanian roads and conditions.",
    image: "/images/dest-safrica.jpg",
    alt: "Cape Town harbour with Table Mountain in the background, South Africa",
  },
  {
    country: "Singapore",
    tagline: "Low-mileage, well-kept cars",
    description:
      "Source carefully maintained, low-mileage vehicles from one of the world's most organised markets.",
    image: "/images/dest-singapore.jpg",
    alt: "Aerial view of the Singapore skyline at dusk",
  },
  {
    country: "United Kingdom",
    tagline: "Premium European brands",
    description:
      "Find premium sedans, SUVs and specialist vehicles from the UK's diverse vehicle market.",
    image: "/images/dest-uk.jpg",
    alt: "Row of classic British terraced houses on a London street",
  },
];

export const VEHICLE_BRANDS = [...new Set(SAMPLE_VEHICLES.map((v) => v.make))];
export const VEHICLE_BODY_TYPES = [...new Set(SAMPLE_VEHICLES.map((v) => v.bodyType))];

export function formatTzs(amount: number): string {
  return `TZS ${amount.toLocaleString("en-TZ")}`;
}

export function formatMileage(km: number): string {
  return `${km.toLocaleString("en-TZ")} km`;
}
