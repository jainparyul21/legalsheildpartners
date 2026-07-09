const areas = [
  {
    title: "Civil, Criminal & Commercial Litigation",
    items: [
      "Representations before the Supreme Court, High Court & Trial Courts",
      "Contractual disputes and recovery proceedings",
      "Arbitration and alternative dispute resolution",
      "White collar matters and regulatory proceedings",
      "Interim reliefs, writ petitions and appellate advocacy",
    ],
  },
  {
    title: "Banking & Finance Advisory",
    items: [
      "Representation before DRT & appellate forums",
      "Loan documentation & enforcement",
      "SARFAESI & recovery proceedings",
      "Financial structuring advisory",
    ],
  },
  {
    title: "Corporate Advisory & Capital Markets",
    items: [
      "Corporate structuring, restructuring & governance",
      "IPO / Pre-IPO due diligence, DRHP/RHP vetting & risk assessment",
      "M&A, slump sale, strategic investments — SHA, SSA & exit structuring",
      "FEMA & FDI advisory including cross-border structuring",
      "Board governance, policy drafting & compliance frameworks",
    ],
  },
  {
    title: "Government Tendering, Contracts & Post-Operational Advisory",
    items: [
      "Bid documentation review & structuring",
      "Regulatory compliance checks & statutory alignment",
      "Post-award compliance monitoring & audit support",
      "Policy drafting, implementation & governance frameworks",
      "Institutional legal retainer & long-term advisory services",
    ],
  },
  {
    title: "Employment & POSH Advisory",
    items: [
      "Employment agreements and HR policies",
      "Labour law compliance & workplace regulations",
      "POSH (Prevention of Sexual Harassment) advisory & internal committee",
    ],
  },
];

export default function PracticeAreas() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <p className="eyebrow text-[#1A2547]/60">Practice Areas</p>
      <h1 className="font-serif-lsp text-5xl md:text-6xl lg:text-7xl text-[#0A1128] mt-4 leading-[0.95] max-w-4xl">
        Five disciplines. One standard of work.
      </h1>
      <div className="h-px w-20 bg-[#D4AF37] my-10" />

      <div className="space-y-px bg-[#1A2547]/10">
        {areas.map((a, i) => (
          <div key={i} className="bg-[#F9F8F6] py-12 md:py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-1">
                <span className="font-serif-lsp text-5xl text-[#D4AF37]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="md:col-span-4">
                <h2 className="font-serif-lsp text-3xl md:text-4xl text-[#0A1128] leading-tight">
                  {a.title}
                </h2>
              </div>
              <ul className="md:col-span-7 space-y-3">
                {a.items.map((it, j) => (
                  <li key={j} className="text-[#475569] leading-relaxed flex gap-3">
                    <span className="text-[#D4AF37] mt-2">—</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
