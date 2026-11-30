"use client";

import { ArrowRight } from "lucide-react";
import { useEnquiryStore } from "@/lib/enquiry-store";

/**
 * Client CTA that opens the import enquiry dialog (Phase 1, frontend-only).
 */
export function EnquireButton({ vehicleName }: { vehicleName: string }) {
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);

  return (
    <button
      onClick={() => openEnquiry()}
      className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_8px_30px_rgba(8,127,184,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
      aria-label={`Enquire about ${vehicleName}`}
    >
      Enquire About This Car
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden
      />
    </button>
  );
}
