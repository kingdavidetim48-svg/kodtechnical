import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO, ENGINEERING_SERVICES, NAVIGATION_LINKS } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Phone, Mail, MapPin, Clock, ChevronRight, ArrowRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0F1934] text-[#E2E8F0] relative">
      {/* Precision Gold Top Divider */}
      <div className="gold-hairline opacity-90" aria-hidden="true" />

      {/* Top Banner: Emergency Industrial Callout */}
      <div className="border-b border-white/10 bg-[#142042] py-5">
        <Container size="default">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="flex h-3 w-3 relative mt-1 sm:mt-0 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-green opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-telemetry-green" />
              </span>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#F4E7BD] font-semibold block">
                  Critical Machinery Failure or Unscheduled Downtime?
                </span>
                <span className="text-sm text-[#CBD5E1] font-normal">
                  24/7 emergency technical intervention available across Port Harcourt &amp; the Niger Delta basin.
                </span>
              </div>
            </div>
            <a
              href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#C5A059] text-[#0F1934] font-semibold text-sm hover:bg-[#D4AF37] hover:shadow-gold-glow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4E7BD] shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Emergency Hotline: {COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Main Footer Columns */}
      <div className="py-14 sm:py-16">
        <Container size="default">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Column 1: Company Profile (4 cols on lg) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <Link
                href="/"
                className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm w-fit"
              >
                <div className="w-9 h-9 relative flex-shrink-0 transition-transform group-hover:scale-105 bg-white/95 rounded-sm p-1">
                  <Image
                    src="/images/brand/kod-logo-icon.png"
                    alt="KOD Technical Services"
                    width={36}
                    height={36}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-display text-xl font-bold text-white tracking-tight">
                  KOD <span className="text-[#C5A059]">TECHNICAL</span>
                </span>
              </Link>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Indigenous Nigerian engineering service provider specializing in precision laser alignment, rotating machinery overhauls, dynamic balancing, and certified machine shop machining.
              </p>
              <div className="flex flex-col gap-1.5 text-sm text-[#94A3B8] pt-3 border-t border-white/10">
                <span>
                  <strong className="text-[#C5A059] font-semibold">C.O.R.E:</strong> Integrity &bull; Commitment &bull; Excellence
                </span>
                <span>
                  <strong className="text-[#C5A059] font-semibold">HQ:</strong> Port Harcourt, Rivers State, Nigeria
                </span>
              </div>
            </div>

            {/* Column 2: Our Solutions (3 cols on lg) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <div>
                <h3 className="font-display text-base font-semibold uppercase tracking-wide text-white">
                  Our Solutions
                </h3>
                <div className="mt-2 h-0.5 w-10 bg-[#C5A059]" aria-hidden="true" />
              </div>
              <ul className="flex flex-col gap-2.5 text-sm">
                {ENGINEERING_SERVICES.slice(3, 8).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-[#CBD5E1] hover:text-[#F4E7BD] flex items-center justify-between group transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm py-0.5"
                    >
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        {service.title}
                      </span>
                      <ChevronRight
                        className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 text-[#C5A059]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    href="/services"
                    className="text-[#C5A059] text-sm font-medium hover:text-[#F4E7BD] inline-flex items-center gap-1.5 group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                  >
                    <span>View All 11 Capabilities</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1 text-[#C5A059]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links (2 cols on lg) */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div>
                <h3 className="font-display text-base font-semibold uppercase tracking-wide text-white">
                  Quick Links
                </h3>
                <div className="mt-2 h-0.5 w-10 bg-[#C5A059]" aria-hidden="true" />
              </div>
              <ul className="flex flex-col gap-2.5 text-sm">
                {NAVIGATION_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#CBD5E1] hover:text-[#F4E7BD] transition-colors inline-flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm py-0.5"
                    >
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="text-[#CBD5E1] hover:text-[#F4E7BD] transition-colors inline-flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm py-0.5"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      Request Quotation
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Information (3 cols on lg) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <div>
                <h3 className="font-display text-base font-semibold uppercase tracking-wide text-white">
                  Contact Us
                </h3>
                <div className="mt-2 h-0.5 w-10 bg-[#C5A059]" aria-hidden="true" />
              </div>
              <ul className="flex flex-col gap-3 text-sm">
                <li className="flex items-start gap-2.5 text-[#CBD5E1]">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" aria-hidden="true" />
                  <span className="leading-relaxed">{COMPANY_INFO.headquarters}</span>
                </li>
                <li className="flex items-center gap-2.5 text-[#CBD5E1]">
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                    className="text-[#CBD5E1] hover:text-[#F4E7BD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                  >
                    {COMPANY_INFO.primaryPhone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-[#CBD5E1]">
                  <Mail className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.primaryEmail}`}
                    className="text-[#CBD5E1] hover:text-[#F4E7BD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                  >
                    {COMPANY_INFO.primaryEmail}
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-[#94A3B8] pt-1">
                  <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" aria-hidden="true" />
                  <span className="leading-relaxed">{COMPANY_INFO.operatingHours}</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 py-5 bg-[#0A1124] text-sm">
        <Container size="default">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="text-[#94A3B8]">
              &copy; {currentYear} {COMPANY_INFO.name}. All Rights Reserved.
            </div>
            <div className="flex items-center gap-6 text-[#94A3B8]">
              <Link
                href="/privacy"
                className="text-[#94A3B8] hover:text-[#F4E7BD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[#94A3B8] hover:text-[#F4E7BD] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
