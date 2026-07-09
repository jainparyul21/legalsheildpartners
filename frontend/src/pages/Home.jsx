import { Link } from "react-router-dom";
import { Scale, Building2, Briefcase, FileText, Users, ArrowRight } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";

const areas = [
  { icon: Scale, title: "Civil, Criminal & Commercial Litigation", desc: "Supreme Court, High Court & Trial Court representations, arbitration, white collar matters." },
  { icon: Building2, title: "Banking & Finance", desc: "DRT, SARFAESI, recovery proceedings, loan documentation & financial structuring." },
  { icon: Briefcase, title: "Corporate Advisory & Capital Markets", desc: "IPO due diligence, M&A, FEMA, FDI, board governance & investor advisory." },
  { icon: FileText, title: "Government Tendering & Contracts", desc: "Bid documentation, regulatory compliance, post-award monitoring & policy drafting." },
  { icon: Users, title: "Employment & POSH Advisory", desc: "Employment contracts, HR policies, labour law and workplace compliance advisory." },
];

const partners = [
  { name: "Kapil Lalwani", role: "Senior Partner", credential: "Advocate · D-4360/2010", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" },
  { name: "Prachi Datta", role: "Partner", credential: "NY & India Qualified · LL.M., University of Chicago", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80" },
  { name: "Swastika Upadhyay", role: "Managing Partner", credential: "Advocate · D-5602/2019", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80" },
];

const ipos = [
  { client: "Star Imaging & Path Lab Ltd.", note: "Listed on BSE (SME-IPO)", tag: "Healthcare" },
  { client: "Sunrays Engineers Ltd.", note: "NSE — DRHP filed 14.02.2026", tag: "Engineering" },
  { client: "GEF Capital", note: "Selling shareholder — Premier Energies IPO", tag: "Capital Markets" },
  { client: "Mars Veterinary Health", note: "Investment into Crown Veterinary Services", tag: "M&A" },
];

export default function Home() {
  return (
    <>
      <HeroSlideshow />

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <p className="eyebrow text-[#1A2547]/60">Established 2019 · New Delhi</p>
            <h2 className="font-serif-lsp text-4xl md:text-5xl lg:text-6xl text-[#0A1128] mt-4 leading-[1.05]">
              A full-service firm built on <em className="text-[#1A2547]">conviction</em> and craft.
            </h2>
            <div className="h-px w-16 bg-[#D4AF37] my-7" />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-lg text-[#475569] leading-relaxed">
              Legal Shield Partners combines courtroom advocacy with transaction-focused
              precision. We advise corporates, institutions, healthcare entities and
              promoters across India — from litigation and regulatory compliance to
              capital-market disclosures and cross-border structuring.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-8 text-[#1A2547] hover:text-[#D4AF37] transition-colors text-sm tracking-[0.2em] uppercase font-semibold"
            >
              Read our story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Practice areas */}
      <section className="bg-[#0A1128] text-[#F9F8F6] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="eyebrow text-[#D4AF37]">Practice</p>
              <h2 className="font-serif-lsp text-4xl md:text-5xl mt-3">What we practise.</h2>
            </div>
            <Link to="/practice-areas" className="text-sm tracking-[0.2em] uppercase text-[#D4AF37] hover:text-[#F9F8F6]">
              All practice areas →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#F9F8F6]/10">
            {areas.map((a, i) => (
              <div key={i} className="bg-[#0A1128] p-10 hover:bg-[#1A2547] transition-colors group">
                <a.icon className="w-7 h-7 text-[#D4AF37]" strokeWidth={1.2} />
                <h3 className="font-serif-lsp text-2xl mt-6 leading-tight">{a.title}</h3>
                <p className="text-sm text-[#F9F8F6]/70 mt-4 leading-relaxed">{a.desc}</p>
                <div className="h-px w-0 bg-[#D4AF37] mt-6 group-hover:w-12 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="text-center mb-16">
          <p className="eyebrow text-[#1A2547]/60">Counsel</p>
          <h2 className="font-serif-lsp text-4xl md:text-5xl text-[#0A1128] mt-3">
            Meet the partners.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {partners.map((p, i) => (
            <div key={i} className="group">
              <div className="aspect-[3/4] overflow-hidden bg-[#1A2547]/5">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
              </div>
              <p className="eyebrow text-[#D4AF37] mt-6">{p.role}</p>
              <h3 className="font-serif-lsp text-3xl text-[#0A1128] mt-2">{p.name}</h3>
              <p className="text-sm text-[#475569] mt-2">{p.credential}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/team" className="inline-flex items-center gap-2 text-[#1A2547] hover:text-[#D4AF37] text-sm tracking-[0.2em] uppercase font-semibold">
            Full team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* IPO Experience */}
      <section className="bg-[#F9F8F6] border-y border-[#1A2547]/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
            <div className="md:col-span-5">
              <p className="eyebrow text-[#1A2547]/60">Track Record</p>
              <h2 className="font-serif-lsp text-4xl md:text-5xl text-[#0A1128] mt-3 leading-tight">
                IPO &amp; transaction experience.
              </h2>
            </div>
            <p className="md:col-span-6 md:col-start-7 text-[#475569] leading-relaxed text-lg">
              Selected engagements where we advised on disclosure, due diligence,
              transaction structuring and investor representation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1A2547]/10">
            {ipos.map((x, i) => (
              <div key={i} className="bg-[#F9F8F6] p-10 hover:bg-[#FFFFFF] transition-colors">
                <p className="eyebrow text-[#D4AF37]">{x.tag}</p>
                <h3 className="font-serif-lsp text-3xl text-[#0A1128] mt-3">{x.client}</h3>
                <p className="text-sm text-[#475569] mt-3">{x.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A2547] text-[#F9F8F6] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <p className="eyebrow text-[#D4AF37]">Engage</p>
          <h2 className="font-serif-lsp text-4xl md:text-6xl mt-4 leading-tight">
            Share your matter in confidence.
          </h2>
          <div className="h-px w-16 bg-[#D4AF37] mx-auto my-7" />
          <p className="text-[#F9F8F6]/75 text-lg max-w-2xl mx-auto">
            Every consultation is reviewed by a partner. Tell us about your matter and a member of the team will revert within one business day.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-10 px-10 py-4 bg-[#D4AF37] text-[#0A1128] hover:bg-[#F9F8F6] transition-colors text-xs tracking-[0.25em] uppercase font-semibold"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
