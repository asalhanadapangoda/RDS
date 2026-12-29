"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { cn } from "@/lib/utils";

const SteelFrame3DCanvas = dynamic(
  () => import("./SteelFrame3DCanvas").then((mod) => mod.SteelFrame3DCanvas),
  { ssr: false }
);

const STAGES = [
  { step: "01", title: "Client Consultation & Site Inspection", detail: "Understanding operational loads, clear-span requirements, site topography, and schedules." },
  { step: "02", title: "Engineering Design & Estimation", detail: "Structural design coordination, shop drawings, quantity take-offs, and material schedules." },
  { step: "03", title: "Material Procurement", detail: "Verified structural steel sections, zinc-aluminium cladding, and certified fasteners." },
  { step: "04", title: "Steel Fabrication", detail: "Precision cutting, drilling, MIG welding, and grinding at our 14,000 sq.ft Thalagala workshop." },
  { step: "05", title: "Surface Preparation & Painting", detail: "Industrial surface preparation and protective anti-corrosion coating systems." },
  { step: "06", title: "Quality Inspection", detail: "Dimensional checks, weld inspections, and coating verification prior to dispatch." },
  { step: "07", title: "Transportation & Site Erection", detail: "Heavy logistics, crane lifting plans, and safe structural steel assembly on site." },
  { step: "08", title: "Final Inspection & Handover", detail: "Joint technical walkthrough, compliance sign-off, and turnkey building handover." },
] as const;

export function ConceptToHandoverProcess() {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"2d" | "3d">("2d");
  const current = STAGES[active] ?? STAGES[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      {/* Interactive Stage List */}
      <div className="grid gap-2 sm:grid-cols-2 lg:col-span-7">
        {STAGES.map((stage, idx) => (
          <button
            key={stage.step}
            type="button"
            onClick={() => setActive(idx)}
            aria-pressed={idx === active}
            className={cn(
              "border p-4 text-left transition-colors",
              idx === active
                ? "border-rds-gold bg-rds-graphite text-white"
                : "border-rds-silver/20 bg-rds-carbon/40 text-rds-silver hover:border-rds-silver/50 hover:text-white"
            )}
          >
            <p className="font-heading text-xs font-semibold tracking-widest text-rds-gold">
              STAGE {stage.step}
            </p>
            <p className="mt-1 font-heading text-sm font-medium">{stage.title}</p>
          </button>
        ))}
      </div>

      {/* Progressive Architectural Steel Frame Blueprint / Interactive 3D */}
      <div className="border border-rds-silver/20 bg-rds-graphite p-8 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold">
            Stage {current.step} of 08
          </p>
          <div className="inline-flex border border-rds-silver/30 text-[11px] font-semibold uppercase">
            <button
              type="button"
              onClick={() => setMode("2d")}
              className={cn("px-2.5 py-1", mode === "2d" ? "bg-rds-gold text-rds-carbon" : "text-rds-silver")}
            >
              2D Blueprint
            </button>
            <button
              type="button"
              onClick={() => setMode("3d")}
              className={cn("px-2.5 py-1", mode === "3d" ? "bg-rds-gold text-rds-carbon" : "text-rds-silver")}
            >
              3D Orbit
            </button>
          </div>
        </div>
        <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{current.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-rds-silver">{current.detail}</p>

        {mode === "3d" ? (
          <SteelFrame3DCanvas stageIndex={active} />
        ) : (
        <svg
          viewBox="0 0 360 180"
          role="img"
          aria-label={`Steel building engineering stage ${current.step}: ${current.title}`}
          className="mt-6 w-full border border-rds-silver/15 bg-rds-carbon p-4"
        >
          {/* Foundation Slab (Stage >= 0) */}
          <line x1="24" y1="150" x2="336" y2="150" stroke="#D49B1A" strokeWidth="3" />
          {/* Steel Columns (Stage >= 2) */}
          <g stroke={active >= 2 ? "#F5F5F3" : "#2E343D"} strokeWidth="4">
            <line x1="50" y1="150" x2="50" y2="75" />
            <line x1="140" y1="150" x2="140" y2="75" />
            <line x1="220" y1="150" x2="220" y2="75" />
            <line x1="310" y1="150" x2="310" y2="75" />
          </g>
          {/* Rafters & Roof Truss (Stage >= 3) */}
          <g stroke={active >= 3 ? "#D49B1A" : "#2E343D"} strokeWidth="3" fill="none">
            <polyline points="50,75 180,30 310,75" />
            <line x1="50" y1="75" x2="310" y2="75" strokeDasharray="4 4" />
          </g>
          {/* Bracing & Purlins (Stage >= 5) */}
          <g stroke={active >= 5 ? "#A0A5AD" : "#242A32"} strokeWidth="1.5">
            <line x1="50" y1="150" x2="140" y2="75" />
            <line x1="140" y1="150" x2="50" y2="75" />
            <line x1="220" y1="150" x2="310" y2="75" />
            <line x1="310" y1="150" x2="220" y2="75" />
          </g>
          {/* Completed Envelope Highlight (Stage >= 6) */}
          {active >= 6 && (
            <polygon
              points="50,75 180,30 310,75 310,150 50,150"
              fill="#D49B1A"
              fillOpacity="0.09"
            />
          )}
        </svg>
        )}
      </div>
    </div>
  );
}
