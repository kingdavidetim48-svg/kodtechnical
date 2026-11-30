import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO, ENGINEERING_SERVICES } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#EFF3F7] bg-white text-[#1E293B] relative">
      {/* Precision Gold Top Divider */}
      <div className="gold-hairline opacity-70" aria-hidden="true" />

      {/* Top Banner: Emergency Industrial Callout */}
      <div className="border-b border-[#EFF3F7]/80 bg-[#FAFAFA] py-5">
        <Container size="default">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-3 w-3 relative" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-green opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-telemetry-green" />
              </span>
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#C5A059] font-bold block">
                  Critical Machinery Failure or Unscheduled Downtime?
                </span>
                <span className="text-sm text-[#1E293B] font-medium">
                  24/7 emergency technical intervention available across Port Harcourt & the Niger Delta basin.
                </span>
              </div>
            </div>
            <a
              href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#1E293B] font-bold text-xs uppercase tracking-wider hover:bg-[#C5A059]/15 hover:shadow-gold-glow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] shrink-0"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Emergency Hotline: {COMPANY_INFO.primaryPhone}</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Main Footer Columns */}
      <div className="py-14 sm:py-20">
        <Container size="default">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Column 1: Company Profile */}
            <div className="flex flex-col gap-4">
              <Link href="/" className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm w-fit">
                <div className="w-8 h-8 relative flex-shrink-0 transition-transform group-hover:scale-105">
                  <Image
                    src="/images/brand/kod-logo-icon.png"
                    alt="KOD Technical Services"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span className="font-display text-lg font-extrabold text-[#1E293B] tracking-tight">
                  KOD <span className="text-gradient-gold">TECHNICAL</span>
                </span>
              </Link>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Indigenous Nigerian engineering service provider specializing in precision laser alignment, rotating machinery overhauls, dynamic balancing, and certified machine shop machining.
              </p>
              <div className="flex flex-col gap-1.5 text-xs font-mono text-[#94A3B8] pt-2 border-t border-[#EFF3F7]">
                <span><strong className="text-[#C5A059]">C.O.R.E:</strong> Integrity &bull; Commitment &bull; Excellence</span>
                <span><strong className="text-[#C5A059]">HQ:</strong> Port Harcourt, Rivers State, Nigeria</span>
              </div>
            </div>

            {/* Column 2: Key Engineering Disciplines */}
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-none" />
                Rotating Machinery
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm">
                {ENGINEERING_SERVICES.slice(3, 7).map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-[#1E293B] hover:text-[#C5A059] flex items-center justify-between group transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm py-0.5"
                    >
                      <span className="transition-transform duration-200 group-hover:translate-x-1">{service.title}</span>
                      <svg className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 text-[#C5A059]" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services"
                    className="text-[#C5A059] font-mono text-xs uppercase tracking-wider hover:text-[#F4E7BD] pt-1 inline-flex items-center gap-1 group"
                  >
                    <span>View All 11 Capabilities</span>
                    <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 text-[#C5A059]" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Contact Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-none" />
                Contact
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm">
                <li className="flex items-start gap-2.5 text-industrial-platinum">
                  <MapPin className="w-4 h-4 text-[#8C733E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-xs leading-relaxed">{COMPANY_INFO.headquarters}</span>
                </li>
                <li className="flex items-center gap-2.5 text-industrial-platinum">
                  <Phone className="w-4 h-4 text-[#8C733E] shrink-0" aria-hidden="true" />
                  <a href={`tel:${COMPANY_INFO.primaryPhoneRaw}`} className="text-xs hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm font-mono">
                    {COMPANY_INFO.primaryPhone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-industrial-platinum">
                  <Mail className="w-4 h-4 text-[#8C733E] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="text-xs hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm font-mono">
                    {COMPANY_INFO.primaryEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-[#94A3B8] text-xs pt-1">
                  <Clock className="w-4 h-4 text-[#8C733E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[11px] leading-relaxed">{COMPANY_INFO.operatingHours}</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Legal & Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-none" />
                Legal
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm">
                <li>
                  <Link href="/privacy" className="hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm">
                    Procurement & RFQ Desk
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#EFF3F7] py-6 bg-[#FAFAFA] text-xs font-mono">
        <Container size="default">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="text-[#94A3B8]">
              &copy; {currentYear} {COMPANY_INFO.name}. All Rights Reserved. Port Harcourt, Rivers State.
            </div>
            <div className="flex items-center gap-6 text-[#94A3B8]">
              <Link href="/privacy" className="hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm">
                Terms of Service
              </Link>
              <Link href="/contact" className="hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm">
                Procurement & RFQ Desk
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}