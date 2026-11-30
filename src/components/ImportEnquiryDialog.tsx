"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEnquiryStore } from "@/lib/enquiry-store";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

const DESTINATION_OPTIONS = [
  "Japan",
  "South Africa",
  "Singapore",
  "United Kingdom",
  "Not sure yet",
];

/**
 * Phase 1: frontend-only enquiry experience.
 * Phase 2: wire the submit handler to POST /api/enquiries.
 */
export function ImportEnquiryDialog() {
  const { isOpen, closeEnquiry, preferredCountry, openSession } = useEnquiryStore();

  const handleClose = (open: boolean) => {
    if (!open) closeEnquiry();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md border-none bg-white p-0 sm:max-w-lg sm:rounded-lg">
        {isOpen ? (
          <EnquiryForm
            key={openSession}
            preferredCountry={preferredCountry}
            onClose={closeEnquiry}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function EnquiryForm({
  preferredCountry,
  onClose,
}: {
  preferredCountry: string | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(preferredCountry ?? "");
  const [details, setDetails] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (phone.trim().length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!country) {
      setError("Please select a preferred market.");
      return;
    }
    if (details.trim().length < 5) {
      setError("Please tell us which car you are looking for.");
      return;
    }

    // Phase 1: simulate the interaction locally. No API call is made.
    // Phase 2: replace with fetch("/api/enquiries", { method: "POST", body: ... })
    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 800);
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 p-8 text-center sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
          <CheckCircle2 className="h-7 w-7 text-brand" aria-hidden />
        </span>
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-2xl font-extrabold text-navy">
            Thank You, {name.trim().split(" ")[0]}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Your import enquiry for a vehicle from{" "}
            <span className="font-semibold text-navy">{country}</span> has been
            recorded. Our team will follow up with you.
          </DialogDescription>
        </DialogHeader>
        <Button
          onClick={onClose}
          className="mt-2 h-11 bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
        >
          Done
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8">
      <DialogHeader>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-brand">
          Import Enquiry
        </p>
        <DialogTitle className="text-2xl font-extrabold tracking-tight text-navy">
          Import Your Car
        </DialogTitle>
        <DialogDescription className="text-muted-foreground">
          Tell us the car you want. We help you source and import it from
          international markets.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="enquiry-name">Full Name</Label>
            <Input
              id="enquiry-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              className="h-11"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="enquiry-phone">Phone Number</Label>
            <Input
              id="enquiry-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+255 ..."
              autoComplete="tel"
              className="h-11"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="enquiry-country">Preferred Market</Label>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger id="enquiry-country" className="h-11 w-full">
              <SelectValue placeholder="Select a market" />
            </SelectTrigger>
            <SelectContent>
              {DESTINATION_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="enquiry-details">Vehicle Details</Label>
          <Textarea
            id="enquiry-details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="e.g. 2022 Toyota Land Cruiser, Automatic, Petrol"
            rows={4}
            className="resize-none"
          />
        </div>

        {error ? (
          <p
            className="rounded-sm border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-12 w-full bg-brand font-semibold text-white hover:bg-brand-dark"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
              Submitting...
            </>
          ) : (
            <>
              Submit Enquiry
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Our team will review your enquiry and get back to you shortly.
        </p>
      </form>
    </div>
  );
}
