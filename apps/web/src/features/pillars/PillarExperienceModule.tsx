"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const PEB_HOTSPOTS = [
  { id: "columns", label: "Structural Columns", detail: "Primary tapered or straight H-section steel columns transferring roof and wind loads to reinforced concrete foundations." },
  { id: "rafters", label: "Primary Rafters", detail: "Clear-span engineered steel rafters fabricated at our Thalagala workshop for wide column-free warehouse interiors." },
  { id: "roof", label: "Roof Systems", detail: "Colour-coated zinc aluminium sheets and insulated panels engineered for tropical weather durability." },
  { id: "walls", label: "Wall Cladding Systems", detail: "Architectural metal wall cladding with integrated louvres, ventilation, and daylight panels." },
  { id: "purlins", label: "Purlins & Girts", detail: "Secondary cold-formed Z/C purlins and girts supporting roof and wall sheeting across bays." },
  { id: "bracing", label: "Wind & Portal Bracing", detail: "Cross-bracing and flange stays providing lateral stability across the entire structural frame." },
] as const;

const AVELORA_STYLES = [
  { name: "Luxury Residence", desc: "A sophisticated modern duplex designed to redefine contemporary living with spacious bedrooms, thoughtfully planned layouts, and refined finishes." },
  { name: "Modern Classic", desc: "A beautifully crafted modern duplex embodying elegance, sophistication, and contemporary luxury with harmonious comfort and timeless style." },
  { name: "Modern & Elegant", desc: "Where elegance meets functionality—thoughtfully designed spaces, luxurious finishes, and sophisticated details for effortless daily comfort." },
  { name: "Modern Contemporary", desc: "Where modern architecture meets refined interior elegance, maximizing space, natural flow, and understated luxury." },
  { name: "Modern Minimalist", desc: "Creative design, luxurious textures, elegant colour palettes, and practical functionality finished with timeless precision." },
] as const;

export function PillarExperienceModule({ slug }: { slug: string }) {
  const [selectedHotspot, setSelectedHotspot] = useState(0);
  const [selectedStyle, setSelectedStyle] = useState(0);

  if (slug === "pre-engineered-steel-buildings") {
    const active = PEB_HOTSPOTS[selectedHotspot] ?? PEB_HOTSPOTS[0];
    return (
      <section className="border border-rds-silver/20 bg-rds-graphite p-8 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold">
          Interactive Structural Anatomy
        </p>
        <h2 className="mt-2 font-heading text-2xl font-semibold">
          Pre-Engineered Steel Building Components
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-2 sm:grid-cols-2 lg:col-span-6">
            {PEB_HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedHotspot(idx)}
                aria-pressed={idx === selectedHotspot}
                className={cn(
                  "border p-3.5 text-left text-xs font-semibold uppercase tracking-wider transition-colors",
                  idx === selectedHotspot
                    ? "border-rds-gold bg-rds-carbon text-rds-gold"
                    : "border-rds-silver/20 bg-rds-carbon/40 text-rds-silver hover:text-white"
                )}
              >
                0{idx + 1} · {spot.label}
              </button>
            ))}
          </div>
          <div className="border border-rds-gold/40 bg-rds-carbon p-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-rds-gold">
              Selected Component
            </p>
            <h3 className="mt-2 font-heading text-xl font-semibold text-white">{active.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-rds-silver">{active.detail}</p>
          </div>
        </div>
      </section>
    );
  }

  if (slug === "interior-design") {
    const activeStyle = AVELORA_STYLES[selectedStyle] ?? AVELORA_STYLES[0];
    return (
      <section className="theme-avelora border border-avelora-champagne/50 bg-avelora-ivory p-8 text-avelora-walnut md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-avelora-champagne">
          Avelora Interior Solutions · Interactive Style Collection
        </p>
        <h2 className="mt-2 font-editorial text-3xl font-semibold md:text-4xl">
          Five Signature Interior Design Directions
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {AVELORA_STYLES.map((style, idx) => (
            <button
              key={style.name}
              type="button"
              onClick={() => setSelectedStyle(idx)}
              aria-pressed={idx === selectedStyle}
              className={cn(
                "px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors",
                idx === selectedStyle
                  ? "bg-avelora-walnut text-avelora-ivory"
                  : "border border-avelora-walnut/30 bg-white/70 text-avelora-walnut hover:border-avelora-walnut"
              )}
            >
              {style.name}
            </button>
          ))}
        </div>
        <div className="mt-6 border border-avelora-champagne/40 bg-white/80 p-6">
          <p className="font-editorial text-2xl font-semibold">{activeStyle.name} Interior Design</p>
          <p className="mt-2 text-sm leading-relaxed text-avelora-walnut/85">{activeStyle.desc}</p>
          <p className="mt-4 text-xs uppercase tracking-wider text-avelora-stone">
            Concept &amp; 3D Visualization Available · Custom Furniture &amp; Turnkey Implementation
          </p>
        </div>
      </section>
    );
  }

  const bespokeMap: Record<string, { eyebrow: string; title: string; items: string[] }> = {
    "structural-steel-fabrication": {
      eyebrow: "Thalagala 14,000 sq.ft Workshop Journey",
      title: "From Raw Steel Sections to Certified Structural Frames",
      items: ["01 · CNC / Gas Cutting", "02 · Magnetic Drilling & Hydraulic Punching", "03 · MIG & Arc Welding", "04 · Grinding & Dimensional QA", "05 · Surface Preparation", "06 · Industrial Anti-Corrosion Coating"],
    },
    "roofing-and-wall-cladding": {
      eyebrow: "RDS Roofing Envelope Systems",
      title: "Engineered Cladding & Accessories Portfolio",
      items: ["Colour-Coated Zinc Aluminium Sheets", "Insulated Thermal Roofing Panels", "Industrial & Commercial Wall Cladding", "Galvanized C & Z Purlins", "Custom Box Gutters & Downpipes", "Ridge Capping & Weather Flashings"],
    },
    "mezzanine-floors-and-staircases": {
      eyebrow: "Vertical Space Optimization",
      title: "Engineered Multi-Level Steel Structures",
      items: ["High-Load Industrial Mezzanine Decks", "Commercial Office & Showroom Mezzanines", "Structural Steel Staircases & Balustrades", "Safe Maintenance Catwalks & Access Platforms"],
    },
    "civil-and-turnkey-construction": {
      eyebrow: "Single-Source Turnkey Delivery",
      title: "Integrated Civil & Structural Execution",
      items: ["Site Clearing & Earthworks", "Reinforced Concrete Foundations & Pedestals", "Heavy-Duty Industrial Floor Slabs", "Masonry, Drainage & Turnkey Handover"],
    },
    "crane-erection-and-logistics": {
      eyebrow: "RDS Heavy Solutions Operations",
      title: "Controlled Heavy Lifting & Site Erection",
      items: ["Project-Specific Engineered Lifting Plans", "Mobile Crane & Rigging Operations", "Structural Steel Transport & Logistics", "Height-Safety Supervision & Full PPE Compliance"],
    },
  };

  const info = bespokeMap[slug];
  if (!info) return null;

  return (
    <section className="border border-rds-silver/30 bg-white p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold-bronze">
        {info.eyebrow}
      </p>
      <h2 className="mt-2 font-heading text-2xl font-semibold text-rds-carbon">{info.title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {info.items.map((item) => (
          <div key={item} className="border-l-2 border-rds-gold bg-rds-platinum p-4 text-sm font-medium text-rds-carbon">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
