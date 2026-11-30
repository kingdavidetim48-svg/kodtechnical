import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { TechCallout } from "@/components/ui/tech-callout";
import { Reveal } from "@/components/ui/reveal";
import { RevealGroup } from "@/components/ui/reveal-group";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { COMPANY_INFO } from "@/lib/constants";
import {
  Compass,
  Target,
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Wrench,
  RotateCw,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Rotating Equipment Engineering & Industrial Servicing",
  description:
    "Learn about KOD Technical Services, an indigenous engineering firm based in Port Harcourt specializing in rotating equipment maintenance, precision alignment, machine shop services, and technical procurement.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About KOD Technical Services — Industrial Engineering & Rotating Machinery",
    description:
      "Indigenous Nigerian engineering company based in Port Harcourt, Rivers State. Precision rotating machinery maintenance, laser alignment, and machine shop operations.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-[#FAFAFA]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ]}
      />

      {/* ── SECTION 1: HEADER & COMPANY INTRODUCTION ── */}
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
        <div className="absolute top-0 right-10 w-[500px] h-[500px] opacity-[0.05] pointer-events-none" aria-hidden="true" style={{
          background: "radial-gradient(circle, #C5A059 0%, transparent 70%)",
        }} />
        <div className="absolute top-0 inset-x-0 gold-hairline opacity-40" aria-hidden="true" />

        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                ABOUT OUR COMPANY &bull; PORT HARCOURT, NIGERIA
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#1E293B] leading-[1.08]">
                Indigenous Technical Precision for Nigeria&apos;s <span className="text-gradient-gold">Energy Sector</span>
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-normal mt-1">
                KOD Technical Services is an indigenous Nigerian engineering company based in Port Harcourt, Rivers State. We specialize in rotating equipment servicing, precision optical and laser alignment, machine shop refurbishment, preventative maintenance, and specialized industrial procurement for the upstream, midstream, and process manufacturing sectors.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── SECTION 2: MISSION & VISION ── */}
      <section className="py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7]">
        <Container size="default">
          <h2 className="sr-only">Mission and Vision</h2>
          <RevealGroup staggerMs={90} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-10 rounded-sm bg-white border border-[#EFF3F7] flex flex-col gap-4 shadow-[0_4px_14px_rgba(30,41,59,0.06)]">
              <div className="flex items-center gap-3 text-[#8C733E]">
                <Target className="w-6 h-6" aria-hidden="true" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  OUR MISSION
                </span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#1E293B]">
                Leadership in Oil &amp; Gas Servicing
              </h3>
              <p className="text-base text-[#64748B] leading-relaxed italic">
                &ldquo;{COMPANY_INFO.mission}&rdquo;
              </p>
              <p className="text-xs text-[#94A3B8] leading-relaxed pt-3 border-t border-[#EFF3F7]">
                Our mission guides our commitment to safe practices, qualified technical personnel, and reliable execution on every client work scope.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-sm bg-white border border-[#EFF3F7] flex flex-col gap-4 shadow-[0_4px_14px_rgba(30,41,59,0.06)]">
              <div className="flex items-center gap-3 text-telemetry-cyan">
                <Compass className="w-6 h-6" aria-hidden="true" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  OUR VISION
                </span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#1E293B]">
                Leading-Edge Technology &amp; Global Competitiveness
              </h3>
              <p className="text-base text-[#64748B] leading-relaxed italic">
                &ldquo;{COMPANY_INFO.vision}&rdquo;
              </p>
              <p className="text-xs text-[#94A3B8] leading-relaxed pt-3 border-t border-[#EFF3F7]">
                We invest in calibrated alignment instrumentation, machining tooling, and modern diagnostic methods to provide local capabilities matching international industry benchmarks.
              </p>
            </div>
          </RevealGroup>
        </Container>
      </section>

      {/* ── SECTION 3: CORE VALUES ── */}
      <section className="py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7]">
        <Container size="default">
          <Reveal direction="up">
            <div className="max-w-2xl mb-14">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                FOUNDATIONAL PRINCIPLES
              </span>
              <h2 className="font-display text-3xl font-extrabold text-[#1E293B] mt-2 leading-tight">
                C.O.R.E Values: Integrity, Commitment &amp; Excellence
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-2 leading-relaxed">
                Our operations and client relationships are governed by the three verified core values established at the foundation of KOD Technical Services.
              </p>
            </div>
          </Reveal>

          <RevealGroup staggerMs={80} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_INFO.coreValues.map((val) => (
              <div
                key={val.title}
                className="p-8 rounded-sm bg-white border border-[#EFF3F7] flex flex-col gap-4 shadow-[0_4px_14px_rgba(30,41,59,0.06)]"
              >
                <div className="w-11 h-11 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#8C733E]">
                  {val.title.charAt(0)}
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#1E293B]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ── SECTION 4: ENGINEERING PHILOSOPHY (LIGHT) ── */}
      <section className="py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <Reveal direction="up">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  ENGINEERING PHILOSOPHY
                </span>
                <h2 className="font-display text-3xl font-extrabold text-[#1E293B] leading-tight mt-2">
                  Root-Cause Resolution for High-Consequence Machinery
                </h2>
                <p className="text-base text-[#64748B] leading-relaxed mt-2">
                  Industrial rotating machinery in oil and gas production, marine terminals, and processing facilities operate under demanding conditions. Premature mechanical breakdown causes costly production downtime and safety risks.
                </p>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-2">
                  Our service approach focuses on addressing the root causes of machinery failure—such as shaft misalignment, excessive runout, dynamic unbalance, or improper mechanical seal installation—rather than merely replacing broken components repeatedly.
                </p>
              </Reveal>

              <Reveal direction="up" delay={120}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="p-6 rounded-sm bg-white border border-[#EFF3F7] flex flex-col gap-2.5 shadow-[0_2px_8px_rgba(30,41,59,0.05)]">
                    <div className="flex items-center gap-2 text-[#8C733E]">
                      <RotateCw className="w-5 h-5" aria-hidden="true" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider">
                        Precision Metrology
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      Utilizing calibrated digital dial gauges and optical laser systems to verify axial float, soft foot, and shaft alignment coordinates under thermal offsets.
                    </p>
                  </div>

                  <div className="p-6 rounded-sm bg-white border border-[#EFF3F7] flex flex-col gap-2.5 shadow-[0_2px_8px_rgba(30,41,59,0.05)]">
                    <div className="flex items-center gap-2 text-telemetry-cyan">
                      <Wrench className="w-5 h-5" aria-hidden="true" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider">
                        In-House Machine Shop
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      Our Port Harcourt facility handles center lathe turning, shaft straightening, casing line-boring, and rotor dynamic balancing under controlled conditions.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="left" delay={100}>
                <div className="relative flex flex-col gap-4 p-8 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_8px_24px_rgba(30,41,59,0.06)]">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E]">
                    SERVICE SCOPE AT A GLANCE
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#1E293B]">
                    11 Core Engineering Services
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    Our service scope covers the complete operating lifecycle of rotating machinery and plant equipment:
                  </p>

                  <div className="flex flex-col gap-2.5 pt-2">
                    {[
                      "Procurement Services & Certified Spares",
                      "OEM Representation & Technical Sourcing",
                      "General Industrial Maintenance & Upkeep",
                      "Laser & Precision Shaft Alignment",
                      "Rotating Equipment Overhaul & Balancing",
                      "Ultra-Modern Machine Shop & Casing Boring",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-mono text-[#1E293B]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#8C733E] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#EFF3F7] mt-2">
                    <Link href="/services">
                      <Button variant="primary" className="w-full justify-center text-xs">
                        Browse Complete Service Catalog
                      </Button>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 5: FACILITY & OPERATIONAL COORDINATES ── */}
      <section className="py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <Reveal direction="up">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  FACILITY & OPERATIONS
                </span>
                <h2 className="font-display text-3xl font-extrabold text-[#1E293B] mt-1 leading-tight">
                  Port Harcourt Machine Shop & Operations Center
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-3">
                  KOD Technical Services operates from our facility at {COMPANY_INFO.headquarters}. Our center accommodates machine shop tooling, component inspection bays, and operational coordination for field maintenance deployments across Rivers State and the Niger Delta.
                </p>

                <div className="flex flex-col gap-3 font-mono text-xs text-[#94A3B8] mt-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-[#1E293B]">{COMPANY_INFO.headquarters}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.operatingHours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                    <a href={`tel:${COMPANY_INFO.primaryPhoneRaw}`} className="text-[#C5A059] hover:underline font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A059] rounded-sm">
                      {COMPANY_INFO.primaryPhone} / {COMPANY_INFO.alternatePhone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                    <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="text-[#C5A059] hover:underline font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A059] rounded-sm">
                      {COMPANY_INFO.primaryEmail}
                    </a>
                  </div>
                </div>

                <div className="mt-4">
                  <TechCallout variant="neutral" kicker="FIELD OPERATIONS PHOTOGRAPHS">
                    The photographs below document actual field deployments and equipment serviced by KOD Technical Services personnel. Images are sourced directly from operational records. Individual client facility names and contract identities are withheld under commercial non-disclosure obligations.
                  </TechCallout>
                </div>
              </Reveal>

              {/* Refined 4-photo authentic field operations grid */}
              <RevealGroup staggerMs={70} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="photo-frame group relative aspect-[16/10] rounded-sm overflow-hidden border border-[#EFF3F7] bg-white hover:border-[#C5A059]/50 transition-colors">
                  <Image
                    src="/images/engineering/field-associated-gas-compressor-station.webp"
                    alt="Associated gas compressor station — field maintenance deployment, Rivers State"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="font-mono text-[10px] text-[#FAFAFA] bg-[#1E293B]/85 px-2.5 py-1 rounded-sm uppercase tracking-wider backdrop-blur-sm border border-[#1E293B]/20">
                      Gas Compressor Station
                    </span>
                  </div>
                </div>

                <div className="photo-frame group relative aspect-[16/10] rounded-sm overflow-hidden border border-[#EFF3F7] bg-white hover:border-[#C5A059]/50 transition-colors">
                  <Image
                    src="/images/engineering/field-compressor-skid-siemens.webp"
                    alt="Centrifugal compressor skid with drive casing — rotating equipment overhaul"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="font-mono text-[10px] text-[#FAFAFA] bg-[#1E293B]/85 px-2.5 py-1 rounded-sm uppercase tracking-wider backdrop-blur-sm border border-[#1E293B]/20">
                      Centrifugal Compressor Skid
                    </span>
                  </div>
                </div>

                <div className="photo-frame group relative aspect-[16/10] rounded-sm overflow-hidden border border-[#EFF3F7] bg-white hover:border-[#C5A059]/50 transition-colors">
                  <Image
                    src="/images/engineering/field-nov-multiplex-pump-servicing.webp"
                    alt="National Oilwell Varco multiplex pump during field servicing and inspection"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="font-mono text-[10px] text-[#FAFAFA] bg-[#1E293B]/85 px-2.5 py-1 rounded-sm uppercase tracking-wider backdrop-blur-sm border border-[#1E293B]/20">
                      NOV Multiplex Pump Servicing
                    </span>
                  </div>
                </div>

                <div className="photo-frame group relative aspect-[16/10] rounded-sm overflow-hidden border border-[#EFF3F7] bg-white hover:border-[#C5A059]/50 transition-colors">
                  <Image
                    src="/images/engineering/field-crew-gas-manifold-maintenance.webp"
                    alt="KOD Technical engineering crew performing gas manifold maintenance operations"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <span className="font-mono text-[10px] text-[#FAFAFA] bg-[#1E293B]/85 px-2.5 py-1 rounded-sm uppercase tracking-wider backdrop-blur-sm border border-[#1E293B]/20">
                      Gas Manifold Maintenance Crew
                    </span>
                  </div>
                </div>
              </RevealGroup>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="left" delay={120}>
                <div className="relative flex flex-col gap-4 p-8 sm:p-10 rounded-sm bg-white border border-[#C5A059]/30 shadow-[0_8px_24px_rgba(30,41,59,0.06)]">
                  <span className="hud-bracket-tl" aria-hidden="true" />
                  <span className="hud-bracket-tr" aria-hidden="true" />
                  <span className="hud-bracket-bl" aria-hidden="true" />
                  <span className="hud-bracket-br" aria-hidden="true" />

                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E]">
                    TECHNICAL CONSULTATION
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-[#1E293B]">
                    Connect With Our Engineering Desk
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Whether you need to discuss equipment overhauls, schedule precision laser alignment, or arrange machine shop component servicing, our team is ready to assist.
                  </p>

                  <div className="flex flex-col gap-3 pt-3">
                    <Link href="/contact">
                      <Button variant="primary" className="w-full justify-center">
                        Submit Technical Inquiry
                      </Button>
                    </Link>
                    <a
                      href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-[#FAFAFA] border border-[#EFF3F7] text-[#1E293B] font-mono text-xs font-bold uppercase tracking-wider hover:border-[#C5A059] hover:text-[#C5A059] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      <Phone className="w-3.5 h-3.5 text-telemetry-green" aria-hidden="true" />
                      <span>Call Primary Hotline</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}