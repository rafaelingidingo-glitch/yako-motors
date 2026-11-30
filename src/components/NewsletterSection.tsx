"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, AlertCircle } from "lucide-react";
import { FadeIn } from "@/components/motion-primitives";

type NewsletterStatus = "idle" | "error" | "submitting" | "success";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Phase 1: frontend validation and interaction only — no email is saved or sent.
 * Phase 2: replace the simulated submit with fetch("/api/newsletter/subscribe").
 */
export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<NewsletterStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const trimmed = email.trim();
    if (!trimmed) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address, e.g. name@example.com");
      return;
    }

    setStatus("submitting");
    // Simulated interaction. Phase 2: POST to the newsletter API instead.
    window.setTimeout(() => {
      setStatus("success");
      setMessage("You are on the list. Watch out for the latest from Yako Motors.");
      setEmail("");
    }, 800);
  };

  return (
    <section className="bg-secondary pb-20 pt-4 sm:pb-24" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-lg bg-navy px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
            {/* Restrained brand decoration */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-brand/15 blur-2xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-light">
                  Newsletter
                </p>
                <h2
                  id="newsletter-heading"
                  className="text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
                >
                  Stay Ahead of the Drive.
                </h2>
                <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
                  Get updates on new arrivals, available vehicles and the latest
                  offers from Yako Motors.
                </p>
              </div>

              <div>
                {status === "success" ? (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-md border border-brand-light/40 bg-brand/20 p-4 sm:p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-light" aria-hidden />
                    <div>
                      <p className="text-sm font-bold text-white">Subscribed</p>
                      <p className="mt-0.5 text-sm text-white/75">{message}</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="relative flex-1">
                        <Mail
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50"
                          aria-hidden
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (status === "error") setStatus("idle");
                          }}
                          placeholder="Enter your email address"
                          aria-label="Email address"
                          aria-invalid={status === "error"}
                          aria-describedby="newsletter-message"
                          className="h-12 w-full rounded-sm border border-white/20 bg-white/10 pl-10 pr-4 text-sm font-medium text-white placeholder:text-white/50 focus:border-brand-light focus:outline-none focus:ring-2 focus:ring-brand-light/50"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-brand px-6 text-sm font-bold tracking-wide text-white transition-colors duration-300 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {status === "submitting" ? "Subscribing..." : "Subscribe"}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </button>
                    </div>
                    <div id="newsletter-message" className="mt-2.5 min-h-[1.25rem]">
                      {status === "error" && message ? (
                        <p
                          role="alert"
                          className="flex items-center gap-1.5 text-sm font-medium text-white"
                        >
                          <AlertCircle className="h-4 w-4 shrink-0 text-brand-light" aria-hidden />
                          {message}
                        </p>
                      ) : (
                        <p className="text-xs text-white/55">
                          No spam. Just the latest from Yako Motors.
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
