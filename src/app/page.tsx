import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedVehicles } from "@/components/FeaturedVehicles";
import { ImportDestinations } from "@/components/ImportDestinations";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { AboutSection } from "@/components/AboutSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ImportEnquiryDialog } from "@/components/ImportEnquiryDialog";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <FeaturedVehicles />
        <ImportDestinations />
        <HowItWorks />
        <WhyChooseUs />
        <AboutSection />
        <NewsletterSection />
        <ContactSection />
      </main>

      <Footer />
      <ImportEnquiryDialog />
    </div>
  );
}
