"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAVIGATION_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();

  // Close mobile drawer on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle escape key to close mobile navigation
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EFF3F7] bg-white/95 backdrop-blur-md">
      <Container size="default">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand Logo & Lockup */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm p-1 -m-1"
            aria-label="KOD Technical Services Home"
          >
            {/* Official KOD Globe Logo */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 relative flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/brand/kod-logo-icon.png"
                alt="KOD Technical Services logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base sm:text-xl font-bold tracking-tight text-[#1E293B] leading-none">
                KOD <span className="text-gradient-gold">TECHNICAL</span>
              </span>
              <span className="hidden sm:block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase mt-1">
                Rotating Equipment &bull; Port Harcourt
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-3" aria-label="Main Navigation">
            {NAVIGATION_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium tracking-normal rounded-sm transition-colors duration-200",
                    isActive
                      ? "text-[#C5A059] font-semibold"
                      : "text-[#1E293B]/85 hover:text-[#C5A059]"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            {/* Prominent Contact CTA */}
            <Link
              href="/contact"
              className="ml-2 inline-flex items-center justify-center h-10 px-5 text-sm font-semibold rounded-sm bg-[#C5A059] text-white hover:bg-[#B28D46] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 text-xs font-semibold rounded-sm bg-[#C5A059] text-white hover:bg-[#B28D46] transition-colors"
            >
              Contact
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-[#1E293B]/80 hover:text-[#C5A059] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#C5A059]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden py-4 border-t border-[#EFF3F7] flex flex-col gap-1 animate-slide-down"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {NAVIGATION_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 text-base font-medium rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]",
                    isActive
                      ? "text-[#C5A059] font-semibold bg-[#F5F7FA]"
                      : "text-[#1E293B]/90 hover:text-[#C5A059] hover:bg-[#F5F7FA]"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 px-1">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-full h-11 px-4 text-sm font-semibold rounded-sm bg-[#C5A059] text-white hover:bg-[#B28D46] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}