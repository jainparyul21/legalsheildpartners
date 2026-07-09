import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { NAV } from "@/constants/testIds";

const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_legal-shield-partner/artifacts/xszunn0b_image.png";

const links = [
  { to: "/", label: "Home", id: NAV.home },
  { to: "/about", label: "About Us", id: NAV.about },
  { to: "/practice-areas", label: "Practice Areas", id: NAV.practice },
  { to: "/team", label: "Our Team", id: NAV.team },
  { to: "/locations", label: "Locations", id: NAV.locations },
  { to: "/contact", label: "Contact", id: NAV.contact },
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#0A1128]">
      {/* Top utility bar */}
      <div className="hidden md:block bg-[#1A2547] text-[#F9F8F6]/80 text-xs">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              +91 98108 11211
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              legalshieldpartners501@gmail.com
            </span>
          </div>
          <span className="tracking-[0.3em] uppercase text-[10px] text-[#D4AF37]">
            Advocates &amp; Legal Consultants
          </span>
        </div>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A2547]/10 shadow-sm"
            : "bg-[#F9F8F6]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between py-4">
          <Link to="/" data-testid={NAV.logo} className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Legal Shield Partners" className="h-12 md:h-14 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={l.id}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `text-sm tracking-wide font-medium transition-colors ${
                    isActive ? "text-[#1A2547]" : "text-[#475569] hover:text-[#1A2547]"
                  }`
                }
              >
                {l.label}
                <span className="block h-px bg-[#D4AF37] mt-1 origin-left transition-transform" />
              </NavLink>
            ))}
            <Link
              to="/contact"
              data-testid={NAV.ctaConsult}
              className="px-6 py-2.5 bg-[#1A2547] text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#1A2547] transition-colors text-xs tracking-[0.2em] uppercase font-semibold"
            >
              Consult Now
            </Link>
          </nav>

          <button
            data-testid={NAV.mobileToggle}
            className="lg:hidden text-[#1A2547]"
            onClick={() => setOpen(!open)}
            aria-label="menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-[#1A2547]/10 bg-[#F9F8F6]">
            <div className="px-6 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  data-testid={`m-${l.id}`}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `py-2 text-base font-medium ${
                      isActive ? "text-[#1A2547]" : "text-[#475569]"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-2 px-6 py-3 bg-[#1A2547] text-[#F9F8F6] text-center text-xs tracking-[0.2em] uppercase font-semibold"
              >
                Consult Now
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0A1128] text-[#F9F8F6]/80 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <img src={LOGO_URL} alt="Legal Shield Partners" className="h-16 w-auto bg-[#F9F8F6] p-2" />
          <p className="mt-5 text-sm leading-relaxed text-[#F9F8F6]/70">
            A New Delhi based full-service law firm offering integrated litigation,
            corporate advisory and capital markets services.
          </p>
        </div>
        <div>
          <p className="eyebrow text-[#D4AF37]">Practice</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Litigation</li>
            <li>Banking &amp; Finance</li>
            <li>Corporate &amp; Capital Markets</li>
            <li>Government Tendering</li>
            <li>Employment &amp; POSH</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-[#D4AF37]">Visit</p>
          <p className="mt-4 text-sm leading-relaxed">
            Head Office: R-501, Basement, New Rajinder Nagar, New Delhi – 110060
            <br />
            <span className="text-[#F9F8F6]/60">
              Branch: J-423, New Rajinder Nagar, New Delhi – 110060
            </span>
          </p>
        </div>
        <div>
          <p className="eyebrow text-[#D4AF37]">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>+91 98108 11211</li>
            <li>+91 88004 94716</li>
            <li>legalshieldpartners501@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#F9F8F6]/10 py-5 text-center text-xs text-[#F9F8F6]/50 px-6">
        © {new Date().getFullYear()} Legal Shield Partners. All rights reserved. ·
        Bar Council of India compliant.
      </div>
    </footer>
  );
}
