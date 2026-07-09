export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <p className="eyebrow text-[#1A2547]/60">About Us</p>
      <h1 className="font-serif-lsp text-5xl md:text-6xl lg:text-7xl text-[#0A1128] mt-4 leading-[0.95] max-w-4xl">
        A firm of advocates and advisers — equal parts craft and conviction.
      </h1>
      <div className="h-px w-20 bg-[#D4AF37] my-10" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-7">
          <p className="text-lg leading-relaxed text-[#475569]">
            Legal Shield Partners was set up in 2019 as a full-service law firm
            headquartered in New Delhi. We were founded on a simple premise — that
            sound legal advice is the union of <em>courtroom experience</em> and{" "}
            <em>transactional precision</em>. Today, we advise corporates,
            institutions, healthcare entities and promoters across India.
          </p>
          <p className="text-lg leading-relaxed text-[#475569] mt-6">
            Our practice spans civil, criminal &amp; commercial litigation,
            banking &amp; finance, corporate advisory and capital markets, government
            tendering, and employment law. We act for our clients with discretion,
            depth and a long-term view.
          </p>
        </div>
        <aside className="md:col-span-4 md:col-start-9 border-l border-[#1A2547]/15 pl-8">
          <p className="eyebrow text-[#D4AF37]">Headquarters</p>
          <p className="mt-3 text-[#0A1128]">
            R-501, Basement,<br />
            New Rajinder Nagar,<br />
            New Delhi – 110060
          </p>
          <p className="eyebrow text-[#D4AF37] mt-8">Branch</p>
          <p className="mt-3 text-[#0A1128]">
            J-423, New Rajinder Nagar,<br />New Delhi – 110060
          </p>
          <p className="eyebrow text-[#D4AF37] mt-8">Established</p>
          <p className="mt-3 font-serif-lsp text-4xl text-[#1A2547]">2019</p>
        </aside>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#1A2547]/15 pt-16">
        {[
          { k: "Integrity", v: "We protect our clients’ interests with discretion and rigour. Confidentiality is non-negotiable." },
          { k: "Craft", v: "Drafting, advocacy and due diligence — each piece of work is reviewed by a partner before it leaves the firm." },
          { k: "Commercial Sense", v: "Legal advice that respects business reality. We solve problems, we do not extend them." },
        ].map((v, i) => (
          <div key={i}>
            <p className="font-serif-lsp text-3xl text-[#1A2547]">{v.k}</p>
            <div className="h-px w-10 bg-[#D4AF37] my-4" />
            <p className="text-[#475569] leading-relaxed">{v.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
