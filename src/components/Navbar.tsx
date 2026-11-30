"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/lib/data";
import { useEnquiryStore } from "@/lib/enquiry-store";
import { EASE } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const openEnquiry = useEnquiryStore((s) => s.openEnquiry);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const navHref = useCallback(
    (href: string) => (isHome ? href : `/${href}`),
    [isHome]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the section currently in view for active-link indication
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close mobile menu when resizing up to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const onNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      if (!isHome) {
        // Navigate back to the home section from a detail page
        router.push(`/${href}`);
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [isHome, router]
  );

  const solid = scrolled || mobileOpen || !isHome;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border/70 bg-white/95 shadow-[0_1px_20px_rgba(18,51,74,0.06)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[4.5rem] lg:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              onNavClick("#home");
            }
          }}
          className="flex items-center gap-3"
          aria-label="Yako Motors — home"
        >
          <span
            className={cn(
              "flex items-center rounded-full bg-white px-2 py-1 transition-shadow",
              solid ? "shadow-none" : "shadow-[0_2px_12px_rgba(0,0,0,0.18)]"
            )}
          >
            <Image
              src="/images/yako-logo.png"
              alt="Yako Motors logo"
              width={112}
              height={30}
              className="h-6 w-auto sm:h-7"
              priority
            />
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <li key={item.href}>
                <Link
                  href={navHref(item.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavClick(item.href);
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative rounded-sm px-3 py-2 text-sm font-semibold tracking-wide transition-colors",
                    solid
                      ? isActive
                        ? "text-brand"
                        : "text-navy hover:text-brand"
                      : isActive
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100",
                      solid ? "bg-brand" : "bg-white",
                      isActive && "scale-x-100"
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <button
            onClick={() => openEnquiry()}
            className={cn(
              "group inline-flex h-10 items-center gap-2 rounded-sm px-5 text-sm font-bold tracking-wide transition-all duration-300",
              solid
                ? "bg-brand text-white hover:bg-brand-dark"
                : "bg-white text-navy hover:bg-white/90"
            )}
          >
            Explore Vehicles
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden
            />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-sm text-white transition-colors hover:bg-white/10 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-navy" aria-hidden />
          ) : (
            <Menu className={cn("h-6 w-6", scrolled ? "text-navy" : "text-white")} aria-hidden />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden border-b border-border bg-white lg:hidden"
          >
            <motion.ul
              className="space-y-1 px-4 pb-6 pt-2"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {NAV_ITEMS.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
                  }}
                >
                  <Link
                    href={navHref(item.href)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(item.href);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-sm px-3 py-3 text-base font-semibold text-navy transition-colors hover:bg-accent hover:text-brand",
                      activeSection === item.href.slice(1) && "text-brand"
                    )}
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
                }}
                className="pt-3"
              >
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openEnquiry();
                  }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand text-base font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  Explore Vehicles
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </motion.li>
            </motion.ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
