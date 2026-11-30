import { create } from "zustand";

interface EnquiryState {
  isOpen: boolean;
  /** Increments each time the dialog opens; used to remount and reset the form. */
  openSession: number;
  preferredCountry: string | null;
  openEnquiry: (country?: string) => void;
  closeEnquiry: () => void;
}

/**
 * Frontend-only enquiry dialog state (Phase 1).
 * Phase 2: submissions will POST to /api/enquiries.
 */
export const useEnquiryStore = create<EnquiryState>((set) => ({
  isOpen: false,
  openSession: 0,
  preferredCountry: null,
  openEnquiry: (country) =>
    set((state) => ({
      isOpen: true,
      openSession: state.openSession + 1,
      preferredCountry: country ?? null,
    })),
  closeEnquiry: () => set({ isOpen: false }),
}));
