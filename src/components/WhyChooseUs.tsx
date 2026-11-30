import { Globe2, BadgeCheck, Handshake, MessagesSquare } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/motion-primitives";

const REASONS = [
  {
    icon: Globe2,
    title: "International Vehicle Sourcing",
    description:
      "We help you source vehicles from Japan, South Africa, Singapore and the United Kingdom.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Vehicle Selection",
    description:
      "Every vehicle in our selection is chosen with care, so you can shop with confidence.",
  },
  {
    icon: Handshake,
    title: "Customer-Focused Service",
    description:
      "Your preferences guide everything we do — from the first enquiry to the final handover.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    description:
      "We keep you informed throughout your vehicle search and import journey.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Yako Motors"
          title="The Right Partner for Your Next Vehicle."
        />

        <StaggerContainer
          stagger={0.1}
          className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {REASONS.map((reason) => (
            <StaggerItem key={reason.title}>
              <div className="group flex flex-col items-start">
                <span className="flex h-12 w-12 items-center justify-center rounded-md border border-brand/25 bg-accent transition-colors duration-300 group-hover:bg-brand">
                  <reason.icon
                    className="h-5 w-5 text-brand transition-colors duration-300 group-hover:text-white"
                    aria-hidden
                  />
                </span>
                <h3 className="mt-5 text-base font-extrabold tracking-tight text-navy sm:text-lg">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
