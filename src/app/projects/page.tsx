import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { RevealGroup } from "@/components/ui/reveal-group";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { COMPANY_INFO } from "@/lib/constants";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects & Field Photography — Oil & Gas Engineering",
  description:
    "Browse authentic field photography from KOD Technical Services rotating equipment deployments across oil, gas, and industrial facilities in Nigeria.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Field Capabilities — KOD Technical Services",
    description:
      "Authentic field photography from KOD Technical Services rotating machinery deployments across Nigeria.",
    url: "/projects",
  },
};

const fieldPhotos = [
  {
    src: "/images/engineering/field-spdc-fuel-gas-scrubber.webp",
    alt: "Fuel gas scrubber skid with pipework — field installation, Rivers State",
    title: "Gas Scrubber Skid Installation",
  },
  {
    src: "/images/engineering/field-gas-conditioning-skid-hoist.webp",
    alt: "Gas conditioning skid with overhead crane — plant installation",
    title: "Gas Conditioning Skid Hoist",
  },
  {
    src: "/images/engineering/field-flare-knockout-drum.webp",
    alt: "Flare knockout drum vessel with piping connections",
    title: "Flare Knockout Drum",
  },
  {
    src: "/images/engineering/field-crew-gas-manifold-maintenance.webp",
    alt: "Engineering crew performing gas manifold maintenance at a flowstation",
    title: "Gas Manifold Maintenance",
  },
  {
    src: "/images/engineering/field-nov-multiplex-pump-servicing.webp",
    alt: "National Oilwell Varco multiplex pump during field servicing",
    title: "Multiplex Plunger Pump",
  },
  {
    src: "/images/engineering/field-gas-scrubber-instrumentation.webp",
    alt: "Gas scrubber manifold with instrumentation and valves at a flow station",
    title: "Instrumented Scrubber Manifold",
  },
  {
    src: "/images/engineering/field-associated-gas-compressor-station.webp",
    alt: "Associated gas compressor station building and piping infrastructure",
    title: "Associated Gas Compressor Station",
  },
  {
    src: "/images/engineering/field-compressor-skid-siemens.webp",
    alt: "Centrifugal compressor skid with drive casing — field site",
    title: "Centrifugal Compressor Skid",
  },
  {
    src: "/images/engineering/field-pump-skid-shelter-installation.webp",
    alt: "Pump skid shelter with piping installation — equipment commissioning",
    title: "Pump Skid Shelter Installation",
  },
  {
    src: "/images/engineering/field-compressor-housing-detail.webp",
    alt: "Compressor housing detail during maintenance inspection",
    title: "Compressor Housing Detail",
  },
  {
    src: "/images/engineering/field-process-piping-manifold.webp",
    alt: "Process piping manifold and valve assembly",
    title: "Process Piping Manifold",
  },
  {
    src: "/images/engineering/field-internal-casing-inspection.webp",
    alt: "Internal casing inspection during pump overhaul",
    title: "Casing Internal Inspection",
  },
];

export default function ProjectsPage() {
  return (
    <div className="flex flex-col bg-[#FAFAFA]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
        ]}
      />

      {/* ── HEADER ── */}
      <section className="relative py-16 sm:py-24 bg-[#FAFAFA] border-b border-[#EFF3F7] overflow-hidden">
        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col items-start gap-4 max-w-3xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                FIELD OPERATIONS
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#1E293B] leading-[1.08]">
                On-Site <span className="text-gradient-gold">Photography</span>
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed font-normal mt-1">
                Photographs from KOD Technical Services field deployments at oil and gas facilities across Rivers State and the Niger Delta. Client names and proprietary markings withheld under commercial confidentiality.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section className="py-20 sm:py-28 bg-[#FAFAFA]" aria-labelledby="field-gallery-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 max-w-none">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  Authenticated Field Photography
                </span>
                <h2 id="field-gallery-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E293B] mt-2 leading-tight">
                  Equipment & Site Operations Record
                </h2>
              </div>
            </div>
          </Reveal>

          <RevealGroup staggerMs={60} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {fieldPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="photo-frame group relative rounded-sm overflow-hidden border border-[#EFF3F7] bg-white shadow-[0_4px_14px_rgba(30,41,59,0.06)]"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between bg-gradient-to-t from-[#1E293B]/90 via-[#1E293B]/10 to-transparent">
                    <span className="font-mono text-[11px] text-[#FAFAFA] font-semibold backdrop-blur-sm">
                      {photo.title}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#FAFAFA] bg-[#C5A059]/80 backdrop-blur-sm px-2 py-0.5 rounded-sm border border-[#C5A059]/80">
                      KOD Technical
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </RevealGroup>

          <p className="mt-8 text-xs text-[#94A3B8] font-mono text-center">
            All photographs document actual KOD Technical Services field deployments. Proprietary client tags and facility names withheld under NDA.
          </p>
        </Container>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="py-20 sm:py-28 bg-[#F5F7FA]" aria-labelledby="discuss-project-heading">
        <Container size="default">
          <Reveal direction="up">
            <div className="relative p-8 sm:p-14 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_8px_24px_rgba(30,41,59,0.06)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="flex flex-col gap-3 max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#C5A059]" />
                  Engineering Consultation
                </span>
                <h2 id="discuss-project-heading" className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1E293B] leading-tight">
                  Planning a Turnaround or Facing a Breakdown?
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  Contact our Port Harcourt engineering desk to discuss laser alignment schedules, plant overhauls, machine shop servicing, or emergency interventions.
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#94A3B8] pt-2">
                  <span>Facility: <strong className="text-[#1E293B]">{COMPANY_INFO.headquarters}</strong></span>
                  <span>&bull;</span>
                  <a href={`tel:${COMPANY_INFO.primaryPhoneRaw}`} className="hover:text-[#C5A059] transition-colors"><strong className="text-[#1E293B]">{COMPANY_INFO.primaryPhone}</strong></a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full lg:w-auto shrink-0">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full justify-center">
                    Contact Engineering Desk
                  </Button>
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.primaryPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-[#F5F7FA] border border-[#EFF3F7] text-[#1E293B] font-mono text-xs font-bold uppercase tracking-wider hover:border-[#C5A059] hover:text-[#C5A059] transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <Phone className="w-4 h-4 text-telemetry-green" aria-hidden="true" />
                  <span>Call Hotline</span>
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}