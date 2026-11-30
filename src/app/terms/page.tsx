import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { COMPANY_INFO } from "@/lib/constants";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service — Industrial Engineering & Procurement Terms",
  description: "Terms of service, engineering engagement standards, and operational guidelines for KOD Technical Services clients.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service — KOD Technical Services",
    description: "Terms of service and engineering engagement provisions for KOD Technical Services.",
    url: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="py-20 sm:py-28 bg-[#FAFAFA] text-[#1E293B] min-h-screen relative">
      <div className="absolute top-0 inset-x-0 gold-hairline opacity-40" aria-hidden="true" />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Terms of Service", url: "/terms" },
        ]}
      />
      <Container size="prose">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#94A3B8] hover:text-[#C5A059] transition-colors mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8C733E] block mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#C5A059]" />
          LEGAL &amp; COMPLIANCE
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E293B] mb-8 tracking-tight">
          Terms of <span className="text-gradient-gold">Commercial Engagement</span>
        </h1>
        <div className="flex flex-col gap-6 text-sm leading-relaxed text-[#64748B] p-8 sm:p-10 rounded-sm bg-white border border-[#EFF3F7] shadow-[0_4px_14px_rgba(30,41,59,0.06)]">
          <p>
            Welcome to {COMPANY_INFO.name}. By accessing our technical website, engineering service catalog, and communication channels, you agree to the following terms and conditions.
          </p>
          <h2 className="font-display text-xl font-extrabold text-[#1E293B] mt-4 border-b border-[#EFF3F7] pb-2">
            1. Engineering Scope &amp; Quotations
          </h2>
          <p>
            Technical descriptions, capabilities, and standards referenced on this website represent general service capabilities. Formal contractual scopes, pricing, tolerances, and turnaround schedules are governed exclusively by formal, written quotations issued by authorized KOD Technical Services representatives.
          </p>
          <h2 className="font-display text-xl font-extrabold text-[#1E293B] mt-4 border-b border-[#EFF3F7] pb-2">
            2. Intellectual Property
          </h2>
          <p>
            All brand elements, engineering diagrams, technical copy, and visual identity tokens are the intellectual property of {COMPANY_INFO.name}.
          </p>
          <h2 className="font-display text-xl font-extrabold text-[#1E293B] mt-4 border-b border-[#EFF3F7] pb-2">
            3. Contact &amp; Inquiries
          </h2>
          <p>
            For questions regarding service terms or commercial contracting, reach our Port Harcourt office at <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="text-[#C5A059] underline hover:text-[#B28D46] transition-colors">{COMPANY_INFO.primaryEmail}</a>.
          </p>
        </div>
      </Container>
    </div>
  );
}