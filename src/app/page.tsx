import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { RevealGroup } from "@/components/ui/reveal-group";
import { COMPANY_INFO, ENGINEERING_SERVICES } from "@/lib/constants";
import { ArrowRight, Phone } from "lucide-react";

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

const featuredServiceSlugs = [
  "precision-alignment",
  "equipment-overhaul",
  "ultra-modern-machine-shop",
  "condition-monitoring",
  "equipment-retrofitting",
  "procurement-services",
];

export default function HomePage() {
  const featuredServices = featuredServiceSlugs
    .map((slug) => ENGINEERING_SERVICES.find((service) => service.slug === slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <div className="flex flex-col bg-[#FAFAFA]">
      {/* ── 1. HERO ── */}
      <section
        className="relative flex items-center overflow-hidden py-14 sm:py-20 lg:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7]"
        aria-labelledby="hero-heading"
      >
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
              <Reveal direction="up" delay={0}>
                <div
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm border border-[#C5A059]/30 bg-[#C5A059]/10"
                  role="status"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-green opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-green" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E]">
                    Rotating Machinery &bull; Port Harcourt
                  </span>
                </div>
              </Reveal>

              <Reveal direction="up" delay={75}>
                <h1
                  id="hero-heading"
                  className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#1E293B] leading-[1.1]"
                >
                  Engineering Precision for Critical{" "}
                  <span className="text-gradient-gold block sm:inline">Rotating Machinery</span>
                </h1>
              </Reveal>

              <Reveal direction="up" delay={130}>
                <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl font-normal">
                  Operating from our Port Harcourt engineering workshop, KOD Technical Services delivers precision laser alignment, dynamic balancing, mechanical overhauls, and machine shop servicing for pumps, compressors, and drivers across the Nigerian energy sector.
                </p>
              </Reveal>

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

              <Reveal direction="up" delay={250} className="w-full">
                <dl
                  className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-[#EFF3F7] mt-2"
                  aria-label="Company at a glance"
                >
                  <div className="flex flex-col">
                    <dt className="font-mono text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight">
                      11
                    </dt>
                    <dd className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Service Disciplines
                    </dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-mono text-2xl sm:text-3xl font-bold text-[#C5A059] tracking-tight">
                      In-House
                    </dt>
                    <dd className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Machine Shop
                    </dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-mono text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight">
                      Laser
                    </dt>
                    <dd className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Shaft Alignment
                    </dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="font-mono text-2xl sm:text-3xl font-bold text-telemetry-cyan tracking-tight">
                      Port Harcourt
                    </dt>
                    <dd className="font-mono text-[11px] text-[#64748B] uppercase tracking-wider mt-1">
                      Head Office
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-5 relative">
              <Reveal direction="left" delay={120}>
                <figure className="relative mx-auto max-w-md lg:max-w-none rounded-sm bg-white border border-[#EFF3F7] shadow-[0_12px_32px_rgba(30,41,59,0.08)] p-5 sm:p-6">
                  <div className="relative rounded-sm overflow-hidden border border-[#EFF3F7] bg-[#F5F7FA]">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src="/images/engineering/field-spdc-fuel-gas-scrubber.webp"
                        alt="Fuel gas scrubber skid installation — KOD Technical Services field work, Rivers State"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/70 via-[#1E293B]/10 to-transparent pointer-events-none" />
                      <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <span className="inline-block font-mono text-[10px] text-white bg-[#1E293B]/85 backdrop-blur-sm px-2.5 py-1 rounded-sm uppercase tracking-wider">
                          Gas Conditioning Skid
                        </span>
                        <span className="font-mono text-[10px] text-[#1E293B] bg-[#C5A059]/40 backdrop-blur-sm px-2 py-0.5 rounded-sm border border-[#C5A059]/50">
                          Field Installation
                        </span>
                      </figcaption>
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-3.5 pt-4 mt-4 border-t border-[#EFF3F7] text-[11px] font-mono">
                    <div className="flex flex-col">
                      <dt className="text-[#64748B]">SERVICE SCOPE</dt>
                      <dd className="text-[#1E293B] font-semibold">Rotating Equipment</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-[#64748B]">REGION</dt>
                      <dd className="text-[#C5A059] font-semibold">Rivers State</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-[#64748B]">FACILITY</dt>
                      <dd className="text-[#1E293B] font-semibold">Stellian Rd, PH</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-[#64748B]">BASE</dt>
                      <dd className="text-[#1E293B] font-semibold">Port Harcourt HQ</dd>
                    </div>
                  </dl>
                </figure>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. ABOUT ── */}
      <section
        className="py-20 sm:py-24 bg-white text-[#1E293B] border-b border-[#EFF3F7]"
        aria-labelledby="about-heading"
      >
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <Reveal direction="up">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  About the Company
                </span>
                <h2
                  id="about-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-[#1E293B] leading-tight mt-2"
                >
                  Indigenous Technical Precision for{" "}
                  <span className="text-gradient-gold">Nigeria&apos;s Energy Sector</span>
                </h2>
              </Reveal>

              <Reveal direction="up" delay={80}>
                <p className="text-base text-[#64748B] leading-relaxed">
                  KOD Technical Services is an indigenous engineering company based in Port Harcourt, Rivers State. We provide rotating equipment servicing, precision laser alignment, machine shop refurbishment, maintenance, and industrial procurement for the upstream, midstream, and process manufacturing sectors.
                </p>
              </Reveal>

              <Reveal direction="up" delay={140}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {COMPANY_INFO.coreValues.map((val) => (
                    <div
                      key={val.title}
                      className="p-5 rounded-sm bg-[#F5F7FA] border border-[#EFF3F7] flex flex-col gap-2"
                    >
                      <div className="w-9 h-9 rounded-sm bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center text-[#8C733E] font-bold text-sm">
                        {val.title.charAt(0)}
                      </div>
                      <h3 className="font-bold text-sm sm:text-base text-[#1E293B]">
                        {val.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#64748B] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal direction="up" delay={190}>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-semibold text-[#C5A059] hover:text-[#B28D46]"
                  >
                    <span>More About KOD Technical</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#1E293B] hover:text-[#C5A059]"
                  >
                    <Phone className="w-3.5 h-3.5 text-telemetry-green" aria-hidden="true" />
                    <span>{COMPANY_INFO.primaryPhone}</span>
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="left" delay={100}>
                <figure className="relative p-6 sm:p-7 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_8px_24px_rgba(30,41,59,0.06)] flex flex-col gap-5">
                  <div className="photo-frame relative rounded-sm overflow-hidden border border-[#EFF3F7]">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src="/images/engineering/field-casing-overhaul-bearings.webp"
                        alt="Casing overhaul and bearing inspection at the KOD Technical machine shop, Port Harcourt"
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <figcaption className="absolute bottom-3 left-3 bg-[#1E293B]/90 text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-sm">
                        Machine Shop Casing Overhaul
                      </figcaption>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EFF3F7] flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                    <span>Workshop: Stellian Rd, Port Harcourt</span>
                    <span className="text-[#8C733E] font-bold">In-House Machining</span>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. SERVICES ── */}
      <section className="py-20 sm:py-28 bg-[#F5F7FA]" aria-labelledby="services-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  Our Services
                </span>
                <h2
                  id="services-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-[#1E293B] mt-2 leading-tight"
                >
                  Core Engineering Disciplines
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] mt-2 max-w-2xl leading-relaxed">
                  From field laser alignment to machine shop component overhauls, our services keep critical plant equipment running.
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
              <article
                key={service.id}
                className="group relative flex flex-col justify-between p-7 sm:p-8 rounded-sm bg-white border border-[#EFF3F7] hover:border-[#C5A059]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(30,41,59,0.08)] h-full"
              >
                <div>
                  <div className="flex items-center mb-4">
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

                  <h3 className="font-display text-xl font-semibold text-[#1E293B] group-hover:text-[#C5A059] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#64748B] mt-3 leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#EFF3F7]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] group-hover:text-[#C5A059] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
                  >
                    <span>View Service</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ── 4. PROJECTS PREVIEW ── */}
      <section className="py-20 sm:py-28 bg-white text-[#1E293B]" aria-labelledby="gallery-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 max-w-none">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  Projects &amp; Field Work
                </span>
                <h2
                  id="gallery-heading"
                  className="font-display text-3xl sm:text-4xl font-bold text-[#1E293B] mt-2 leading-tight"
                >
                  On Site With Our Engineers
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] mt-2 leading-relaxed">
                  Photographs from KOD Technical Services field deployments across oil and gas facilities in Rivers State and the Niger Delta.
                </p>
              </div>
              <Link href="/projects" className="shrink-0">
                <Button variant="secondary" icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}>
                  View Projects
                </Button>
              </Link>
            </div>
          </Reveal>

          <RevealGroup staggerMs={60} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                src: "/images/engineering/field-spdc-fuel-gas-scrubber.webp",
                alt: "Fuel gas scrubber skid with pipework — field installation, Rivers State",
                title: "Gas Scrubber Skid",
              },
              {
                src: "/images/engineering/field-flare-knockout-drum.webp",
                alt: "Flare knockout drum vessel with piping connections",
                title: "Flare Knockout Drum",
              },
              {
                src: "/images/engineering/field-nov-multiplex-pump-servicing.webp",
                alt: "Multiplex plunger pump during field servicing",
                title: "Multiplex Pump Servicing",
              },
            ].map((photo) => (
              <div
                key={photo.src}
                className="photo-frame group relative rounded-sm overflow-hidden border border-[#EFF3F7] bg-white shadow-[0_4px_14px_rgba(30,41,59,0.06)]"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/75 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 left-3 font-mono text-[11px] text-[#FAFAFA] bg-[#1E293B]/85 px-2.5 py-1 rounded-sm backdrop-blur-sm font-semibold">
                    {photo.title}
                  </span>
                </div>
              </div>
            ))}
          </RevealGroup>
        </Container>
      </section>

      {/* ── 5. CLIENTS ── */}
      <section
        className="py-16 sm:py-20 bg-[#F5F7FA] border-t border-[#EFF3F7]"
        aria-labelledby="clients-heading"
      >
        <Container size="default">
          <Reveal direction="up">
            <div className="text-center mb-10">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                Clients
              </span>
              <h2
                id="clients-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E293B] mt-2"
              >
                Trusted by Industry Operators
              </h2>
            </div>
          </Reveal>

          <div className="clients-marquee-wrapper relative overflow-hidden py-2">
            {/* Soft edge fades */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-white to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-white to-transparent"
              aria-hidden="true"
            />

            <div className="clients-marquee-track">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  className="flex flex-nowrap items-start gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
                  aria-hidden={dupIndex === 1 ? "true" : undefined}
                >
                  {[
                    { name: "Sahara Energy", path: "/images/clients/sahara-energy.jpg" },
                    { name: "Neconde Energy", path: "/images/clients/neconde-energy.png" },
                    { name: "ND Western", path: "/images/clients/nd-western.png" },
                    { name: "First Hydrocarbon Nigeria (FHN)", path: "/images/clients/fhn-logo.jpg" },
                    { name: "Newcross Energy", path: null },
                    { name: "Heirs Holdings Oil & Gas (HHOG)", path: "/images/clients/heirs-energies.png" },
                    { name: "ExxonMobil", path: "/images/clients-pending-permission/exxonmobil-logo.svg" },
                    { name: "Shell", path: "/images/clients-pending-permission/shell-logo.webp" },
                    { name: "Chevron", path: "/images/clients-pending-permission/chevron-logo.webp" },
                    { name: "Seplat Energy", path: "/images/clients-pending-permission/seplat-energy-logo.webp" },
                    { name: "Agip", path: "/images/clients-pending-permission/eni-agip-logo.webp" },
                  ].map((client) => (
                    <div
                      key={`${dupIndex}-${client.name}`}
                      className="flex flex-col items-center gap-2.5 w-44 sm:w-48 shrink-0"
                    >
                      <div className="w-full flex items-center justify-center p-4 rounded-sm bg-white border border-[#EFF3F7] h-20 transition-all duration-300 hover:border-[#C5A059]/50 hover:shadow-[0_6px_18px_rgba(30,41,59,0.06)]">
                        {client.path ? (
                          <Image
                            src={client.path}
                            alt={dupIndex === 0 ? `${client.name} logo` : ""}
                            width={140}
                            height={70}
                            className="object-contain max-h-12 w-auto rounded-sm opacity-90 hover:opacity-100 transition-opacity"
                            unoptimized={client.path.endsWith(".svg")}
                          />
                        ) : (
                          <span className="font-display text-xs font-bold uppercase tracking-wider text-[#1E293B] text-center leading-tight">
                            {client.name}
                          </span>
                        )}
                      </div>
                      <span className="font-display text-xs font-semibold text-[#1E293B] text-center leading-snug">
                        {client.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <Reveal direction="up" delay={100}>
            <p className="mt-8 text-[11px] font-mono text-[#94A3B8] text-center">
              Client identities represented under NDA agreements.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ── 6. CONTACT ── */}
      <section className="py-20 sm:py-28 bg-[#F5F7FA] text-[#1E293B]" aria-labelledby="contact-cta-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="relative p-8 sm:p-14 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_12px_32px_rgba(30,41,59,0.06)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="flex flex-col gap-3 max-w-2xl">
                <h2
                  id="contact-cta-heading"
                  className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E293B] leading-tight"
                >
                  Have a Rotating Equipment Scope?
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  Talk to our engineers in Port Harcourt about alignment, overhauls, machine shop servicing, or procurement.
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#94A3B8] pt-2">
                  <a
                    href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                    className="inline-flex items-center gap-2 hover:text-[#C5A059] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-telemetry-green" aria-hidden="true" />
                    <strong className="text-[#1E293B] font-semibold">{COMPANY_INFO.primaryPhone}</strong>
                  </a>
                  <span className="hidden sm:inline">&bull;</span>
                  <a
                    href={`mailto:${COMPANY_INFO.primaryEmail}`}
                    className="hover:text-[#C5A059] transition-colors"
                  >
                    {COMPANY_INFO.primaryEmail}
                  </a>
                  <span className="hidden sm:inline">&bull;</span>
                  <span>{COMPANY_INFO.addressShort}</span>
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
                  <span>Call Our Team</span>
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
