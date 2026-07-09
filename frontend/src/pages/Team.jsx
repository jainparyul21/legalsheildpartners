const team = [
  {
    name: "Kapil Lalwani",
    role: "Senior Partner · Advocate",
    enrol: "D-4360/2010",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=80",
    bio: "Former Law Clerk to Hon'ble Mr. Justice (Retd.) Dalveer Bhandari, Supreme Court of India. Formerly associated with Mr. Sidharth Luthra, Former ASG of India.",
    exp: [
      "Practising before the Supreme Court of India & Delhi High Court",
      "Head Legal Retainer — Star Imaging & Path Lab Ltd., AS Kidney Hospital, Sindhi Council of India",
      "Legal Advisor — Virmani Education Trust & Hiva Traders",
      "Regulatory compliances, complex litigation & institutional representation",
    ],
  },
  {
    name: "Prachi Datta",
    role: "Partner · Attorney (NY & India)",
    enrol: "LL.M., The University of Chicago Law School",
    img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1000&q=80",
    bio: "Adjunct Faculty — Corporate & M&A Laws at Jindal Global Law School. External Legal Counsel — Thought Arbitrage Consultancy.",
    exp: [
      "M&A, Corporate Structuring & Cross-border Transactions",
      "FDI, FEMA & IPO Due Diligence",
      "Whistleblower & Compliance Framework Advisory",
      "Shareholders', share subscription and investment agreements",
      "Transaction documentation for private equity and strategic investments",
    ],
  },
  {
    name: "Swastika Upadhyay",
    role: "Managing Partner · Advocate",
    enrol: "D-5602/2019",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=80",
    bio: "Heads firm operations and the corporate retainer practice. Litigation & compliance advisory across regulated sectors.",
    exp: [
      "Legal Retainer — Star Imaging & Path Lab Ltd., AS Kidney Hospital, Sindhi Council of India",
      "Legal Advisor — Virmani Education Trust, Sanjeev Furnishers & Sunrays Engineers Ltd.",
      "IPO Due Diligence & Regulatory Advisory",
      "Medico-Legal & Statutory Compliance",
      "Corporate governance & compliance monitoring",
    ],
  },
];

export default function Team() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <p className="eyebrow text-[#1A2547]/60">Our Team</p>
      <h1 className="font-serif-lsp text-5xl md:text-6xl lg:text-7xl text-[#0A1128] mt-4 leading-[0.95] max-w-4xl">
        Counsel you can put your trust in.
      </h1>
      <div className="h-px w-20 bg-[#D4AF37] my-10" />

      <div className="space-y-24">
        {team.map((m, i) => (
          <div
            key={i}
            className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start ${
              i % 2 === 1 ? "md:[direction:rtl]" : ""
            }`}
          >
            <div className="md:col-span-5 md:[direction:ltr]">
              <div className="aspect-[3/4] overflow-hidden bg-[#1A2547]/5">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-7 md:[direction:ltr]">
              <p className="eyebrow text-[#D4AF37]">{m.role}</p>
              <h2 className="font-serif-lsp text-4xl md:text-5xl text-[#0A1128] mt-3">{m.name}</h2>
              <p className="text-sm text-[#475569] mt-2">Enrolment / Qualification: {m.enrol}</p>
              <div className="h-px w-16 bg-[#D4AF37] my-6" />
              <p className="text-[#475569] leading-relaxed text-lg">{m.bio}</p>
              <ul className="mt-6 space-y-3">
                {m.exp.map((e, j) => (
                  <li key={j} className="text-[#475569] flex gap-3">
                    <span className="text-[#D4AF37] mt-2">—</span>
                    <span>{e}</span>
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
