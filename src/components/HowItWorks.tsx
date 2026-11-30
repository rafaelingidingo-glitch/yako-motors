"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/motion-primitives";

const STEPS = [
  {
    number: "01",
    title: "Choose Your Car",
    description: "Tell us your preferred vehicle, model and specifications.",
  },
  {
    number: "02",
    title: "We Source It",
    description: "We help source your preferred vehicle from international markets.",
  },
  {
    number: "03",
    title: "Get Your Car",
    description: "Stay informed throughout the import process.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-secondary py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Three Steps to Your New Car."
        />

        <StaggerContainer
          stagger={0.15}
          className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8"
        >
          {STEPS.map((step, index) => (
            <StaggerItem key={step.number}>
              <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
                {/* Connector line (desktop) */}
                {index < STEPS.length - 1 ? (
                  <div
                    aria-hidden
                    className="absolute left-[calc(50%+3.5rem)] top-8 hidden h-px w-[calc(100%-7rem)] bg-border md:block"
                  />
                ) : null}
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brand/30 bg-white text-xl font-extrabold tracking-tight text-brand shadow-sm">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-extrabold tracking-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-14 text-center text-sm font-medium text-muted-foreground"
        >
          A simple, transparent process — you are informed at every stage.
        </motion.p>
      </div>
    </section>
  );
}
