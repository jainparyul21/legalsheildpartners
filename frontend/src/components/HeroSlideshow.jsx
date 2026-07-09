import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO } from "@/constants/testIds";

const slides = [
  {
    url: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Litigation",
    title: "Counsel that commands the courtroom.",
    sub: "Representing clients before the Supreme Court, High Courts and Trial Courts across India.",
  },
  {
    url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Capital Markets",
    title: "Precision in every transaction.",
    sub: "IPO, M&A and cross-border advisory — drafted, vetted and disclosed with discipline.",
  },
  {
    url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Corporate Advisory",
    title: "A trusted voice in the boardroom.",
    sub: "Governance, restructuring, FEMA and FDI guidance for promoters and institutions.",
  },
  {
    url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Banking & Finance",
    title: "Enforcement, recovery, resolution.",
    sub: "DRT, SARFAESI and financial structuring — calibrated to commercial reality.",
  },
  {
    url: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Compliance",
    title: "Regulatory clarity, by design.",
    sub: "Policy drafting, audits and post-award monitoring across regulated sectors.",
  },
  {
    url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=80",
    eyebrow: "Partnership",
    title: "Long-term counsel. Considered judgement.",
    sub: "Retainer advisory for healthcare, education, manufacturing and capital market entrants.",
  },
];

export default function HeroSlideshow() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setI((p) => (p + 1) % slides.length);

  return (
    <section
      data-testid={HERO.slideshow}
      className="relative h-[88vh] min-h-[600px] w-full overflow-hidden bg-[#0A1128]"
    >
      {slides.map((s, idx) => (
        <div
          key={idx}
          className="hero-slide"
          style={{
            backgroundImage: `url(${s.url})`,
            opacity: i === idx ? 1 : 0,
            transform: i === idx ? "scale(1.05)" : "scale(1)",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128]/70 via-[#0A1128]/50 to-[#0A1128]/85" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 flex items-end pb-24 md:pb-32">
        <div className="max-w-3xl text-[#F9F8F6]">
          <p className="eyebrow text-[#D4AF37]">{slides[i].eyebrow}</p>
          <h1 className="font-serif-lsp text-5xl md:text-7xl lg:text-[88px] leading-[0.95] mt-5 font-medium">
            {slides[i].title}
          </h1>
          <div className="h-px w-20 bg-[#D4AF37] my-7" />
          <p className="text-base md:text-lg text-[#F9F8F6]/80 max-w-2xl leading-relaxed">
            {slides[i].sub}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/contact"
              data-testid={HERO.ctaPrimary}
              className="px-8 py-4 bg-[#D4AF37] text-[#0A1128] hover:bg-[#F9F8F6] transition-colors text-xs tracking-[0.25em] uppercase font-semibold"
            >
              Request a Consultation
            </Link>
            <Link
              to="/practice-areas"
              data-testid={HERO.ctaSecondary}
              className="px-8 py-4 border border-[#F9F8F6]/40 text-[#F9F8F6] hover:bg-[#F9F8F6] hover:text-[#0A1128] transition-colors text-xs tracking-[0.25em] uppercase font-semibold"
            >
              Explore Practice Areas
            </Link>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 right-6 md:right-12 z-10 flex items-center gap-3">
        <button
          onClick={prev}
          aria-label="previous"
          className="w-11 h-11 border border-[#F9F8F6]/40 text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#0A1128] hover:border-[#D4AF37] transition-colors flex items-center justify-center"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={next}
          aria-label="next"
          className="w-11 h-11 border border-[#F9F8F6]/40 text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#0A1128] hover:border-[#D4AF37] transition-colors flex items-center justify-center"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-10 left-6 md:left-12 z-10 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            data-testid={HERO.dot(idx)}
            onClick={() => setI(idx)}
            aria-label={`slide-${idx + 1}`}
            className={`h-[2px] transition-all duration-300 ${
              i === idx ? "w-10 bg-[#D4AF37]" : "w-5 bg-[#F9F8F6]/40"
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute top-8 right-6 md:right-12 z-10 text-[#F9F8F6]/60 text-xs tracking-[0.3em]">
        <span className="text-[#D4AF37]">{String(i + 1).padStart(2, "0")}</span>
        <span className="mx-2">/</span>
        {String(slides.length).padStart(2, "0")}
      </div>
    </section>
  );
}
