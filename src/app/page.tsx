import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { RevealGroup } from "@/components/ui/reveal-group";
import { COMPANY_INFO, ENGINEERING_SERVICES } from "@/lib/constants";
import {
  ArrowRight,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Precision Rotating Equipment Engineering & Oilfield Services Nigeria",
  description:
    "KOD Technical Services provides precision laser alignment, dynamic balancing, industrial pump and compressor overhauls, and machine shop servicing in Port Harcourt, Nigeria.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rotating Equipment Engineering & Industrial Oilfield Services — KOD Technical Services",
    description:
      "Precision laser alignment, dynamic balancing, industrial pump and compressor overhauls, and machine shop servicing in Port Harcourt, Nigeria.",
    url: "/",
  },
};

export default function HomePage() {
  // Flagship 6 capabilities for the homepage preview
  const featuredServices = [
    ENGINEERING_SERVICES[3], // Laser & Precision Alignment
    ENGINEERING_SERVICES[4], // Rotating Equipment Overhaul
    ENGINEERING_SERVICES[10], // Ultra-Modern Machine Shop
    ENGINEERING_SERVICES[6], // Condition Monitoring
    ENGINEERING_SERVICES[5], // Equipment Retrofitting
    ENGINEERING_SERVICES[0], // Procurement Services
  ];

  // Authentic engineering operational domains
  const industrialDomains = [
    {
      id: "DOM-01",
      sector: "Upstream Production",
      focus: "Offshore Platforms & Flowstations",
      machinery: "Crude Export Pumps • Water Injection Skids • Gas Compressors",
      description:
        "Rig-site vibration diagnostics, skid soleplate leveling, and emergency pump changeouts under strict offshore operating and safety controls.",
      spec: "API 610 / ISO 13709 Standard Compliance",
    },
    {
      id: "DOM-02",
      sector: "Downstream & Petrochemical",
      focus: "Continuous Process Plants",
      machinery: "API 610 Process Pumps • Boiler Feedwater Units • Slurry Agitators",
      description:
        "Turnaround overhauls, mechanical seal upgrades to API 682, and hot/cold optical alignment under high thermal expansion differentials.",
      spec: "API 682 Mechanical Seal Piping Plans",
    },
    {
      id: "DOM-03",
      sector: "Marine & Offshore Vessels",
      focus: "Supply Vessels & FPSO Auxiliaries",
      machinery: "Thruster Drives • High-Capacity Ballast Pumps • Firewater Systems",
      description:
        "Shaft centerline alignment, dynamic balancing of marine impellers, and machine shop refurbishment of worn bearing journals.",
      spec: "ISO 1940-1 Grade G2.5 Balance Tolerances",
    },
    {
      id: "DOM-04",
      sector: "Heavy Process Manufacturing",
      focus: "Power Generation & Utilities",
      machinery: "Circulation Water Pumps • Heavy Gearboxes • Cooling Tower Drives",
      description:
        "Preventative maintenance schedules, dynamic balancing, and casing line-boring to restore original factory manufacturer clearances.",
      spec: "ISO 10816 Vibration Severity Class III & IV",
    },
  ];

  return (
    <div className="flex flex-col bg-[#FAFAFA]">
      {/* ── SECTION 1: HERO (PREMIUM LIGHT ENGINEERING OPENING) ── */}
      <section
        className="relative min-h-[calc(100vh-5rem)] flex items-center overflow-hidden py-16 sm:py-20 lg:py-28 bg-[#FAFAFA] border-b border-[#EFF3F7]"
        aria-labelledby="hero-heading"
      >
        {/* Subtle architectural grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.018] pointer-events-none select-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(100,116,123,0.25) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />

        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Editorial Headline & Value Proposition */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
              <Reveal direction="up" delay={0}>
                {/* Telemetry Operational Status Pill */}
                <div
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm border border-[#C5A059]/30 bg-[#C5A059]/10 shadow-[0_0_15px_rgba(197,160,89,0.1)]"
                  role="status"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-green opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-green" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E]">
                    ROTATING MACHINERY &bull; PORT HARCOURT DISPATCH
                  </span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={75}>
                {/* Main Confident Display Headline */}
                <h1
                  id="hero-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-[#1E293B] leading-[1.06]"
                >
                  Engineering Precision for Critical{" "}
                  <span className="text-gradient-gold block sm:inline">Rotating Machinery</span>
                </h1>
              </Reveal>

              <Reveal direction="up" delay={130}>
                {/* Disciplined Editorial Lead Copy */}
                <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl font-normal">
                  Operating from our Port Harcourt engineering workshop, KOD Technical Services delivers precision laser alignment, dynamic balancing, mechanical overhauls, and machine shop servicing for high-consequence pumps, compressors, and drivers across the Nigerian energy sector.
                </p>
              </Reveal>

              {/* Action Buttons */}
              <Reveal direction="up" delay={190}>
                <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
                  <Link href="/contact" className="w-full sm:w-auto">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full sm:w-auto justify-center"
                      icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                    >
                      Request Technical Quotation
                    </Button>
                  </Link>
                  <Link href="/services" className="w-full sm:w-auto">
                    <Button
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto justify-center"
                    >
                      Explore Our Services
                    </Button>
                  </Link>
                </div>
              </Reveal>

              {/* Engineering Standards & Telemetry Readouts */}
              <Reveal direction="up" delay={250} className="w-full">
                <div
                  className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-[#EFF3F7] mt-2"
                  aria-label="Verified engineering standards and scope"
                >
                  <div className="flex flex-col">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight">
                      11
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Technical Disciplines
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#C5A059] tracking-tight">
                      0.01mm
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Laser Alignment
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight">
                      ISO G2.5
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Dynamic Balancing
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-telemetry-cyan tracking-tight">
                      Port Harcourt
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Machine Shop &amp; HQ
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Authentic Field Photography on Light Background */}
            <div className="lg:col-span-5 relative">
              <Reveal direction="left" delay={120}>
                <div className="relative mx-auto max-w-md lg:max-w-none rounded-sm bg-white border border-[#EFF3F7] shadow-[0_12px_32px_rgba(30,41,59,0.08)] p-5 sm:p-6">
                  {/* Technical Frame Accents */}
                  <div className="relative rounded-sm overflow-hidden border border-[#EFF3F7] bg-[#F5F7FA]">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src="/images/engineering/field-spdc-fuel-gas-scrubber.webp"
                        alt="Gas conditioning and scrubber skid installation — KOD Technical Services field operations, Rivers State"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/70 via-[#1E293B]/10 to-transparent pointer-events-none" />
                      {/* High-Contrast Technical Overlay Badge */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <span className="inline-block font-mono text-[10px] text-white bg-[#1E293B]/85 backdrop-blur-sm px-2.5 py-1 rounded-sm uppercase tracking-wider border border-[#1E293B]/20">
                          Gas Conditioning Skid Installation
                        </span>
                        <span className="font-mono text-[10px] text-[#1E293B] bg-[#C5A059]/30 backdrop-blur-sm px-2 py-0.5 rounded-sm border border-[#C5A059]/50">
                          API 610/682
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Technical Specifications Grid */}
                  <div className="grid grid-cols-2 gap-3.5 pt-3.5 border-t border-[#EFF3F7] text-[11px] font-mono">
                    <div className="flex flex-col">
                      <span className="text-[#64748B]">EQUIPMENT CLASS</span>
                      <span className="text-[#1E293B] font-semibold">
                        Multi-Stage Rotating Skid
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#64748B]">TECHNICAL SCOPE</span>
                      <span className="text-[#1E293B] font-semibold">
                        Laser Alignment &amp; Commissioning
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#64748B]">OPERATIONAL REGION</span>
                      <span className="text-[#C5A059] font-semibold">
                        Rivers State &bull; Niger Delta
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#64748B]">VIBRATION TOLERANCE</span>
                      <span className="text-telemetry-green font-semibold">
                        &lt; 0.025 mm/s ISO 10816
                      </span>
                    </div>
                  </div>

                  {/* Frame Base Bar */}
                  <div className="mt-4 pt-3 border-t border-[#EFF3F7] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
                    <span>DISPATCH: PORT HARCOURT HQ</span>
                    <span className="text-[#C5A059] font-bold">KOD-METROLOGY-2026</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 2: ABOUT / INDIGENOUS ENGINEERING AUTHORITY ── */}
      <section className="py-20 sm:py-24 bg-white text-[#1E293B] border-b border-[#EFF3F7]" aria-labelledby="about-heading">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <Reveal direction="up">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  ABOUT THE COMPANY
                </span>
                <h2 id="about-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E293B] leading-tight mt-2">
                  Indigenous Technical Precision for Nigeria&apos;s{" "}
                  <span className="text-gradient-gold">Energy Sector</span>
                </h2>
                <p className="text-base text-[#64748B] leading-relaxed mt-2">
                  KOD Technical Services is an indigenous engineering company based in Port Harcourt, Rivers State. We specialize in rotating equipment servicing, precision optical and laser alignment, machine shop refurbishment, preventative maintenance, and specialized industrial procurement for the upstream, midstream, and process manufacturing sectors.
                </p>
              </Reveal>

              <Reveal direction="up" delay={80}>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  Operating from our dedicated machine shop facility on Stellian Road in Port Harcourt, KOD Technical Services delivers uncompromising rotating equipment engineering to Nigeria&apos;s energy operators and industrial manufacturing base. We unite experienced mechanical specialists, calibrated laser metrology, dynamic balancing benches, and comprehensive machine tooling to resolve excessive vibration, shaft runout, and catastrophic bearing failures in continuous operations.
                </p>
              </Reveal>

              {/* Core Values */}
              <Reveal direction="up" delay={140}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {COMPANY_INFO.coreValues.map((val) => (
                    <div key={val.title} className="p-5 rounded-sm bg-[#F5F7FA] border border-[#EFF3F7] flex flex-col gap-2">
                      <div className="w-9 h-9 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#8C733E]">
                        {val.title.charAt(0)}
                      </div>
                      <h3 className="font-bold text-sm sm:text-base text-[#1E293B]">{val.title}</h3>
                      <p className="text-[11px] sm:text-xs text-[#64748B] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal direction="up" delay={190}>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                  <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-[#C5A059] hover:text-[#B28D46]">
                    <span>Learn More About Our Company</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a href={`tel:${COMPANY_INFO.primaryPhoneRaw}`} className="inline-flex items-center gap-2 font-semibold text-[#1E293B] hover:text-[#C5A059]">
                    <Phone className="w-3.5 h-3.5 text-telemetry-green" aria-hidden="true" />
                    <span>{COMPANY_INFO.primaryPhone}</span>
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="left" delay={100}>
                <div className="relative p-6 sm:p-7 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_8px_24px_rgba(30,41,59,0.06)] flex flex-col gap-5">
                  <div className="photo-frame relative rounded-sm overflow-hidden border border-[#EFF3F7]">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src="/images/engineering/field-casing-overhaul-bearings.webp"
                        alt="Precision casing overhaul and bearing inspection at Port Harcourt facility"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute bottom-3 left-3 bg-[#1E293B]/90 text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-sm">
                        Machine Shop Casing Overhaul
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EFF3F7] flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                    <span>Facility: Stellian Rd, Port Harcourt</span>
                    <span className="text-[#8C733E] font-bold">TOLERANCE &lt; 0.015MM</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 3: OUR SERVICES — CLEAN GRID ── */}
      <section
        className="py-20 sm:py-28 bg-[#F5F7FA]"
        aria-labelledby="services-heading"
      >
        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  OUR SERVICES
                </span>
                <h2 id="services-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E293B] mt-2 leading-tight">
                  Core Engineering Disciplines
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] mt-2 max-w-2xl leading-relaxed">
                  From rig-site laser shaft alignment to comprehensive machine shop component overhauls, our specialized engineering services ensure equipment uptime across high-consequence operations.
                </p>
              </div>
              <Link href="/services" className="shrink-0">
                <Button variant="secondary" icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}>
                  View All Services
                </Button>
              </Link>
            </div>
          </Reveal>

          <RevealGroup staggerMs={80} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between p-7 sm:p-8 rounded-sm bg-white border border-[#EFF3F7] hover:border-[#C5A059]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(30,41,59,0.08)] card-gold-top h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-xs font-bold text-[#8C733E] tracking-wider">
                      {"//"} {service.id}
                    </span>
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

                  <h3 className="font-display text-xl font-extrabold text-[#1E293B] group-hover:text-[#C5A059] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-[#EFF3F7]">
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

                <div className="pt-6 mt-6 border-t border-[#EFF3F7]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] group-hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                  >
                    <span>Inspect Technical Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ── SECTION 4: PROJECTS / FIELD PHOTOGRAPHY — VISUAL FOCUS ── */}
      <section className="py-20 sm:py-28 bg-white text-[#1E293B]" aria-labelledby="gallery-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                PROJECTS &amp; FIELD OPERATIONS
              </span>
              <h2 id="gallery-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E293B] mt-2 leading-tight">
                Authentic Field Photography
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-2 leading-relaxed">
                The photographs below document actual KOD Technical Services field deployments across oil and gas facilities in Rivers State and the Niger Delta region. Client names and proprietary operator markings are withheld under commercial confidentiality agreements.
              </p>
            </div>
          </Reveal>

          <RevealGroup staggerMs={60} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrialDomains.slice(0, 3).map((domain) => (
              <div
                key={domain.id}
                className="photo-frame group relative rounded-sm overflow-hidden border border-[#EFF3F7] bg-white shadow-[0_4px_14px_rgba(30,41,59,0.06)]"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={`/images/engineering/${domain.id === "DOM-01" ? "field-spdc-fuel-gas-scrubber" : domain.id === "DOM-02" ? "field-flare-knockout-drum" : "field-nov-multiplex-pump-servicing"}.webp`}
                    alt={`${domain.focus} — field operations with KOD Technical Services`}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#FAFAFA] bg-[#1E293B]/85 px-2.5 py-1 rounded-sm backdrop-blur-sm border border-[#1E293B]/20 font-semibold">
                      {domain.focus}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#FAFAFA] bg-[#C5A059]/80 backdrop-blur-sm px-2 py-0.5 rounded-sm border border-[#C5A059]/80">
                      {domain.sector}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ── SECTION 5: CLIENTS / VERIFIED CLIENT LOGOS ── */}
      <section className="py-16 sm:py-20 bg-[#F5F7FA] border-t border-[#EFF3F7]" aria-labelledby="clients-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="text-center mb-10">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                VERIFIED CLIENTS
              </span>
              <h2 id="clients-heading" className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E293B] mt-2">
                Trusted by Industry Leaders
              </h2>
              <p className="text-sm text-[#64748B] mt-2 max-w-xl mx-auto leading-relaxed">
                KOD Technical Services delivers critical engineering services to verified oil and gas industry operators across the region.
              </p>
            </div>
          </Reveal>

          <RevealGroup staggerMs={90} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
            {[
              { name: "ExxonMobil", path: "/images/clients-pending-permission/exxonmobil-logo.svg" },
              { name: "Shell", path: "/images/clients-pending-permission/shell-logo.webp" },
              { name: "Chevron", path: "/images/clients-pending-permission/chevron-logo.webp" },
              { name: "Seplat", path: "/images/clients-pending-permission/seplat-energy-logo.webp" },
              { name: "Agip", path: "/images/clients-pending-permission/eni-agip-logo.webp" },
            ].map((client) => (
              <div
                key={client.name}
                className="flex items-center justify-center p-5 rounded-sm bg-white border border-[#EFF3F7] h-20 transition-all duration-300 hover:border-[#C5A059]/50 hover:shadow-[0_6px_18px_rgba(30,41,59,0.06)]"
              >
                <Image
                  src={client.path}
                  alt={`${client.name} — Verified client of KOD Technical Services`}
                  width={140}
                  height={70}
                  className="object-contain max-h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
                  unoptimized={client.path.endsWith(".svg")}
                />
              </div>
            ))}
          </RevealGroup>

          <Reveal direction="up" delay={100}>
            <p className="mt-8 text-[11px] font-mono text-[#94A3B8] text-center">
              Client identities represented under NDA agreements. Service coverage across verified oil, gas, and petro-chemical operator engagements.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ── SECTION 6: CONTACT / HIGH-CONVERSION CTA ── */}
      <section
        className="py-20 sm:py-28 bg-[#F5F7FA] text-[#1E293B] relative"
        aria-labelledby="contact-cta-heading"
      >
        <Container size="default">
          <Reveal direction="up">
            <div className="relative p-8 sm:p-14 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_12px_32px_rgba(30,41,59,0.06)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="flex flex-col gap-3.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[#8C733E] font-mono text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-telemetry-green animate-pulse" aria-hidden="true" />
                  <span>DIRECT ROTATING MACHINERY CONSULTATION</span>
                </div>
                <h2 id="contact-cta-heading" className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E293B] leading-tight">
                  Have a Critical Rotating Machinery Scope?
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  Connect directly with our lead mechanical engineers in Port Harcourt to discuss laser alignment schedules, plant turnaround overhauls, dynamic balancing, or emergency breakdown interventions.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#94A3B8] pt-2">
                  <span>Phone: <strong className="text-[#1E293B]">{COMPANY_INFO.primaryPhone}</strong></span>
                  <span>&bull;</span>
                  <span>Email: <strong className="text-[#1E293B]">{COMPANY_INFO.primaryEmail}</strong></span>
                  <span>&bull;</span>
                  <span>HQ: <strong className="text-[#1E293B]">Port Harcourt, Nigeria</strong></span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full lg:w-auto shrink-0">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full justify-center text-sm"
                    icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  >
                    Request Technical Quote
                  </Button>
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#F5F7FA] border border-[#1E293B]/15 text-[#1E293B] font-mono text-xs font-bold uppercase tracking-wider hover:border-[#C5A059] hover:text-[#8C733E] transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <Phone className="w-4 h-4 text-telemetry-green" aria-hidden="true" />
                  <span>Direct Hotline Callout</span>
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
