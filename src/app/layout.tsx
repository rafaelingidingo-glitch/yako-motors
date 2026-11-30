import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yakomotors.co.tz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yako Motors — Buy & Import Your Preferred Car to Tanzania",
    template: "%s | Yako Motors",
  },
  description:
    "Yako Motors helps you buy and import your preferred vehicle from Japan, South Africa, Singapore and the United Kingdom. Quality vehicles, straightforward import process, based in Kawe Maringo, Dar es Salaam.",
  keywords: [
    "Yako Motors",
    "car import Tanzania",
    "import cars from Japan",
    "used cars Dar es Salaam",
    "vehicle import Singapore",
    "car import UK",
    "car import South Africa",
    "magari yako",
  ],
  authors: [{ name: "Yako Motors" }],
  creator: "Yako Motors",
  icons: {
    icon: "/images/yako-logo.png",
  },
  openGraph: {
    title: "Yako Motors — Your Dream Car. Delivered.",
    description:
      "Buy and import your preferred car from Japan, South Africa, Singapore and the UK. Visit us at Kawe Maringo, Dar es Salaam.",
    url: SITE_URL,
    siteName: "Yako Motors",
    locale: "en_TZ",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1920,
        height: 1080,
        alt: "Range Rover luxury SUV at sunset — Yako Motors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yako Motors — Your Dream Car. Delivered.",
    description:
      "Buy and import your preferred car from Japan, South Africa, Singapore and the UK.",
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#12334A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${manrope.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
