"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EASE } from "@/components/motion-primitives";
import { useEnquiryStore } from "@/lib/enquiry-store";

function scrollTo(hash: string) {
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSection() {
  const reduced = useReducedMotion();
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);

  const container = reduced
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
      };

  const line = reduced
    ? undefined
    : {
        hidden: { opacity: 0, y: 34 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
      };

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-navy-deep">
      {/* Cinematic vehicle photograph */}
      <motion.div
        className="absolute inset-0"
        initial={reduced ? undefined : { scale: 1.08, opacity: 0.85 }}
        animate={reduced ? undefined : { scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
      >
        <Image
          src="/images/hero.jpg"
          alt="Range Rover luxury SUV driving across a snowfield at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Legibility gradients — kept within brand navy tones */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy/35 to-navy-deep/55"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-28 pt-32 sm:px-6 sm:pb-32 lg:px-8 lg:pb-36">
        <motion.div
          variants={container}
          initial={reduced ? undefined : "hidden"}
          animate={reduced ? undefined : "show"}
          className="max-w-3xl"
        >
          <motion.p
            variants={line}
            className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-white/85"
          >
            <span aria-hidden className="inline-block h-px w-10 bg-brand-light" />
            Yako Motors
          </motion.p>

          <motion.h1
            variants={line}
            className="text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Your Dream Car.
            <br />
            <span className="text-brand-light">Delivered.</span>
          </motion.h1>

          <motion.p
            variants={line}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg"
          >
            Buy and import your preferred car from Japan, South Africa, Singapore
            and the United Kingdom.
          </motion.p>

          <motion.div variants={line} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={() => scrollTo("#vehicles")}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-brand px-7 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_8px_30px_rgba(8,127,184,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Explore Vehicles
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </button>
            <button
              onClick={() => openEnquiry()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-white/40 bg-white/5 px-7 text-sm font-bold tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Import Your Car
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo("#vehicles")}
        aria-label="Scroll to vehicles"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 p-2 text-white/60 transition-colors hover:text-white sm:block"
        animate={reduced ? undefined : { y: [0, 8, 0] }}
        transition={reduced ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-6 w-6" aria-hidden />
      </motion.button>
    </section>
  );
}
