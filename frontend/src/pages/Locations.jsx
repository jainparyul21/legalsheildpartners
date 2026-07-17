import { useState } from "react";
import { MapPin } from "lucide-react";

const locations = [
  { name: "New Delhi", state: "Delhi", hq: true },
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Varanasi", state: "Uttar Pradesh" },
  { name: "Dehradun", state: "Uttarakhand" },
  { name: "Ramnagar", state: "Uttarakhand" },
  { name: "Chandigarh", state: "Chandigarh" },
  { name: "Gandhinagar", state: "Gujarat" },
];

// Pre-computed coordinate positions on the India SVG silhouette (percent of viewBox)
const cityPos = {
  "New Delhi": { x: 38, y: 28 },
  Jaipur: { x: 35, y: 33 },
  Varanasi: { x: 51, y: 35 },
  Dehradun: { x: 40, y: 22 },
  Ramnagar: { x: 41, y: 25 },
  Chandigarh: { x: 38, y: 21 },
  Gandhinagar: { x: 26, y: 40 },
};

export default function Locations() {
  const [hover, setHover] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <p className="eyebrow text-[#1A2547]/60">Locations</p>
      <h1 className="font-serif-lsp text-5xl md:text-6xl lg:text-7xl text-[#0A1128] mt-4 leading-[0.95] max-w-4xl">
        Pan-India presence. Delhi-led counsel.
      </h1>
      <div className="h-px w-20 bg-[#D4AF37] my-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Movable India map */}
        <div className="lg:col-span-7 bg-[#0A1128] p-8 md:p-12 relative overflow-hidden">
          <p className="eyebrow text-[#D4AF37]">Network</p>
          <h2 className="font-serif-lsp text-3xl text-[#F9F8F6] mt-2 mb-6">Where we appear.</h2>
          <div className="relative aspect-[4/5] w-full">
            <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
              {/* Stylised India outline */}
              <path
                d="M30 12 L42 14 L48 18 L52 16 L60 22 L66 28 L70 36 L66 44 L62 50 L56 58 L52 66 L46 74 L40 82 L36 86 L30 80 L26 70 L22 60 L20 50 L18 42 L20 34 L24 26 L26 20 Z"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="0.5"
                strokeOpacity="0.5"
              />
              {/* Connection lines from Delhi to all */}
              {locations.map((l, i) => {
                if (l.name === "New Delhi") return null;
                const p = cityPos[l.name];
                const d = cityPos["New Delhi"];
                return (
                  <line
                    key={`l-${i}`}
                    x1={d.x}
                    y1={d.y}
                    x2={p.x}
                    y2={p.y}
                    stroke="#D4AF37"
                    strokeWidth="0.15"
                    strokeOpacity={hover === l.name ? 0.9 : 0.25}
                    strokeDasharray="0.6 0.6"
                    className="transition-all duration-300"
                  />
                );
              })}
              {/* City pins */}
              {locations.map((l, i) => {
                const p = cityPos[l.name];
                const active = hover === l.name;
                return (
                  <g
                    key={i}
                    onMouseEnter={() => setHover(l.name)}
                    onMouseLeave={() => setHover(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={active ? 2 : 1.3}
                      fill="#D4AF37"
                      className="transition-all duration-300"
                    />
                    {l.hq && (
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="3"
                        fill="none"
                        stroke="#D4AF37"
                        strokeWidth="0.3"
                        className="animate-pulse"
                      />
                    )}
                    <text
                      x={p.x + 3}
                      y={p.y + 0.8}
                      fill={active ? "#F9F8F6" : "#F9F8F6CC"}
                      fontSize="2.2"
                      className="font-sans-lsp"
                    >
                      {l.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="text-xs text-[#F9F8F6]/50 mt-4">Hover a city to highlight its connection to Delhi HQ.</p>
        </div>

        {/* List */}
        <div className="lg:col-span-5">
          <p className="eyebrow text-[#1A2547]/60">Presence</p>
          <h2 className="font-serif-lsp text-3xl text-[#0A1128] mt-2 mb-8">Cities we appear in.</h2>
          <ul className="divide-y divide-[#1A2547]/10">
            {locations.map((l, i) => (
              <li
                key={i}
                onMouseEnter={() => setHover(l.name)}
                onMouseLeave={() => setHover(null)}
                className={`py-4 flex items-center justify-between transition-colors ${
                  hover === l.name ? "text-[#1A2547]" : "text-[#475569]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-serif-lsp text-2xl text-[#0A1128]">{l.name}</span>
                  {l.hq && <span className="eyebrow text-[#D4AF37] ml-1">HQ</span>}
                </span>
                <span className="text-sm">{l.state}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Google Map of Delhi office */}
      <div className="mt-20">
        <p className="eyebrow text-[#1A2547]/60">Delhi Head Office</p>
        <h2 className="font-serif-lsp text-3xl md:text-4xl text-[#0A1128] mt-2">
          J-423, Pocket J, New Rajinder Nagar, New Delhi – 110060
        </h2>
        <div className="h-px w-16 bg-[#D4AF37] my-6" />
        <a
          href="https://maps.app.goo.gl/N9nLTPQjAEe1bXRYA"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mb-6 text-[#1A2547] hover:text-[#D4AF37] transition-colors text-xs tracking-[0.2em] uppercase font-semibold"
        >
          <MapPin className="w-4 h-4" /> Get Directions
        </a>
        <div className="aspect-[16/9] w-full border border-[#1A2547]/15 overflow-hidden">
          <iframe
            title="Legal Shield Partners — Pocket J, New Rajinder Nagar"
            src="https://maps.google.com/maps?q=28.6385606,77.1776331&z=17&hl=en&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
