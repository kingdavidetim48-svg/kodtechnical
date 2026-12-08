import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { RevealGroup } from "@/components/ui/reveal-group";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { ENGINEERING_SERVICES, COMPANY_INFO } from "@/lib/constants";
import {
  ArrowRight,
  Phone,
  Wrench,
  Cog,
  Boxes,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Engineering Services Directory — 11 Core Disciplines",
  description:
    "Explore the 11 verified engineering services offered by KOD Technical Services, including rotating equipment overhaul, laser alignment, machine shop servicing, and technical procurement in Port Harcourt, Nigeria.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Engineering Services Directory — KOD Technical Services",
    description:
      "Comprehensive catalog of 11 core industrial engineering services: rotating equipment overhauls, laser shaft alignment, machine shop machining, and procurement in Nigeria.",
    url: "/services",
  },
};

export default function ServicesPage() {
  const categoryCounts = ENGINEERING_SERVICES.reduce<Record<string, number>>(
    (acc, service) => {
      acc[service.category] = (acc[service.category] ?? 0) + 1;
      return acc;
    },
    {}
  );

  const categoryIcons = {
    "Rotating Machinery": <Cog className="w-4 h-4 text-[#64748B]" aria-hidden="true" />,
    "Precision Maintenance": <Wrench className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />,
    "Industrial Supply": <Boxes className="w-4 h-4 text-[#64748B]" aria-hidden="true" />,
  };

  return (
    <div className="flex flex-col bg-[#FAFAFA]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Engineering Services", url: "/services" },
        ]}
      />

      {/* ── HEADER SECTION ── */}
      <section className="relative py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none select-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(100,116,123,0.2) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          className="absolute top-0 right-10 w-[500px] h-[500px] opacity-[0.05] pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle, #C5A059 0%, transparent 70%)",
          }}
        />
        <div className="absolute top-0 inset-x-0 gold-hairline opacity-40" aria-hidden="true" />

        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                TECHNICAL CAPABILITIES &bull; PORT HARCOURT
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1E293B] leading-[1.12]">
                11 Core Engineering & <span className="text-gradient-gold">Industrial Disciplines</span>
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-normal mt-1">
                KOD Technical Services delivers specialized mechanical and rotating machinery engineering designed to safeguard plant uptime and operational safety across Nigeria&apos;s oil, gas, and process industries.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── SERVICES DIRECTORY GRID ── */}
      <section className="py-20 sm:py-28 bg-[#FAFAFA]" aria-labelledby="services-catalog-heading">
        <Container size="default">
          {/* Section Introduction */}
          <Reveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <h2 id="services-catalog-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#1E293B]">
                  Comprehensive Service Directory
                </h2>
                <p className="text-sm text-[#64748B] mt-1.5 max-w-2xl">
                  Each service is backed by experienced mechanical engineers and our Port Harcourt machine shop. Click any discipline to review technical scope, covered machinery, and inquiry guidelines.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-mono min-w-0">
                <span className="px-3 py-1.5 rounded-sm border border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059] font-bold">
                  Rotating Machinery ({categoryCounts["Rotating Machinery"] ?? 0})
                </span>
                <span className="px-3 py-1.5 rounded-sm border border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059] font-bold">
                  Precision Maintenance ({categoryCounts["Precision Maintenance"] ?? 0})
                </span>
                <span className="px-3 py-1.5 rounded-sm border border-[#EFF3F7] text-[#64748B] font-bold">
                  Industrial Supply ({categoryCounts["Industrial Supply"] ?? 0})
                </span>
              </div>
            </div>
          </Reveal>

          {/* 11 Services Grid with Staggered Entrance */}
          <RevealGroup staggerMs={65} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGINEERING_SERVICES.map((service) => (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between p-7 sm:p-8 rounded-sm bg-white border border-[#EFF3F7] hover:border-[#C5A059]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(30,41,59,0.08)] h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-bold text-[#8C733E] tracking-wider">
                      {"//"} {service.id}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {categoryIcons[service.category]}
                      <Badge
                        variant={
                          service.category === "Rotating Machinery"
                            ? "cyan"
                            : service.category === "Precision Maintenance"
                              ? "gold"
                              : "neutral"
                        }
                      >
                        {service.category}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#1E293B] group-hover:text-[#C5A059] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[#EFF3F7]">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-sm bg-[#F5F7FA] border border-[#EFF3F7] text-[#64748B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-[#EFF3F7]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] group-hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                  >
                    <span>View Technical Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </RevealGroup>

          {/* ── HOW TO ENGAGE KOD TECHNICAL ── */}
          <Reveal direction="up" delay={100}>
            <div className="relative mt-14 md:mt-24 p-8 sm:p-12 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_20px_50px_rgba(30,41,59,0.08)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <span className="hud-bracket-tl" aria-hidden="true" />
              <span className="hud-bracket-tr" aria-hidden="true" />
              <span className="hud-bracket-bl" aria-hidden="true" />
              <span className="hud-bracket-br" aria-hidden="true" />

              <div className="flex flex-col gap-2.5 max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E]">
                  TECHNICAL INQUIRIES & WORK SCOPES
                </span>
                <h3 className="font-display text-2xl font-bold text-[#1E293B]">
                  Need to discuss a specific rotating machinery challenge?
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  Our Port Harcourt engineers review equipment datasheets, operating symptoms, and turnaround schedules to determine the appropriate service approach.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <a
                  href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#F5F7FA] border border-[#EFF3F7] text-[#1E293B] font-mono text-xs font-bold uppercase hover:border-[#C5A059] hover:text-[#C5A059] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <Phone className="w-3.5 h-3.5 text-telemetry-green" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.primaryPhone}</span>
                </a>
                <Link href="/contact">
                  <Button variant="primary">
                    Inquire Engineering Desk
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}