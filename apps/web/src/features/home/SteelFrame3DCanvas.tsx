"use client";

import { useEffect, useRef, useState } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Beam {
  a: Point3D;
  b: Point3D;
  minStage: number;
  color: string;
  width: number;
}

// 3D Portal-Frame Steel Warehouse Model (progressive stages 0..7)
const BEAMS: Beam[] = (() => {
  const list: Beam[] = [];
  const bays = [-120, -40, 40, 120];
  const halfW = 70;
  const eaveY = 48;
  const ridgeY = 82;

  // Foundation perimeter (Stage 0+)
  list.push(
    { a: { x: -halfW, y: 0, z: -120 }, b: { x: halfW, y: 0, z: -120 }, minStage: 0, color: "#D49B1A", width: 2 },
    { a: { x: halfW, y: 0, z: -120 }, b: { x: halfW, y: 0, z: 120 }, minStage: 0, color: "#D49B1A", width: 2 },
    { a: { x: halfW, y: 0, z: 120 }, b: { x: -halfW, y: 0, z: 120 }, minStage: 0, color: "#D49B1A", width: 2 },
    { a: { x: -halfW, y: 0, z: 120 }, b: { x: -halfW, y: 0, z: -120 }, minStage: 0, color: "#D49B1A", width: 2 }
  );

  for (const z of bays) {
    // Primary columns (Stage 2+)
    list.push(
      { a: { x: -halfW, y: 0, z }, b: { x: -halfW, y: eaveY, z }, minStage: 2, color: "#F5F5F3", width: 2.5 },
      { a: { x: halfW, y: 0, z }, b: { x: halfW, y: eaveY, z }, minStage: 2, color: "#F5F5F3", width: 2.5 }
    );
    // Primary tapered rafters (Stage 3+)
    list.push(
      { a: { x: -halfW, y: eaveY, z }, b: { x: 0, y: ridgeY, z }, minStage: 3, color: "#D49B1A", width: 2.2 },
      { a: { x: halfW, y: eaveY, z }, b: { x: 0, y: ridgeY, z }, minStage: 3, color: "#D49B1A", width: 2.2 }
    );
  }

  // Eave struts, ridge beam & purlins (Stage 4+)
  list.push(
    { a: { x: -halfW, y: eaveY, z: -120 }, b: { x: -halfW, y: eaveY, z: 120 }, minStage: 4, color: "#A0A5AD", width: 1.5 },
    { a: { x: halfW, y: eaveY, z: -120 }, b: { x: halfW, y: eaveY, z: 120 }, minStage: 4, color: "#A0A5AD", width: 1.5 },
    { a: { x: 0, y: ridgeY, z: -120 }, b: { x: 0, y: ridgeY, z: 120 }, minStage: 4, color: "#F5C242", width: 1.8 },
    { a: { x: -halfW / 2, y: (eaveY + ridgeY) / 2, z: -120 }, b: { x: -halfW / 2, y: (eaveY + ridgeY) / 2, z: 120 }, minStage: 4, color: "#A0A5AD", width: 1.1 },
    { a: { x: halfW / 2, y: (eaveY + ridgeY) / 2, z: -120 }, b: { x: halfW / 2, y: (eaveY + ridgeY) / 2, z: 120 }, minStage: 4, color: "#A0A5AD", width: 1.1 }
  );

  // Wind cross-bracing (Stage 5+)
  list.push(
    { a: { x: -halfW, y: 0, z: -120 }, b: { x: -halfW, y: eaveY, z: -40 }, minStage: 5, color: "#D49B1A", width: 1 },
    { a: { x: -halfW, y: eaveY, z: -120 }, b: { x: -halfW, y: 0, z: -40 }, minStage: 5, color: "#D49B1A", width: 1 },
    { a: { x: halfW, y: 0, z: 40 }, b: { x: halfW, y: eaveY, z: 120 }, minStage: 5, color: "#D49B1A", width: 1 },
    { a: { x: halfW, y: eaveY, z: 40 }, b: { x: halfW, y: 0, z: 120 }, minStage: 5, color: "#D49B1A", width: 1 }
  );

  return list;
})();

export function SteelFrame3DCanvas({ stageIndex }: { stageIndex: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [angles, setAngles] = useState({ yaw: 0.62, pitch: 0.32 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background grid glow
    ctx.fillStyle = "#101216";
    ctx.fillRect(0, 0, w, h);

    const cosY = Math.cos(angles.yaw);
    const sinY = Math.sin(angles.yaw);
    const cosP = Math.cos(angles.pitch);
    const sinP = Math.sin(angles.pitch);

    const project = (pt: Point3D) => {
      const rx = pt.x * cosY - pt.z * sinY;
      const rz = pt.x * sinY + pt.z * cosY;
      const ry = pt.y * cosP - rz * sinP;
      const depth = pt.y * sinP + rz * cosP + 340;
      const scale = 310 / Math.max(depth, 80);
      return {
        x: w / 2 + rx * scale,
        y: h * 0.72 - ry * scale,
      };
    };

    for (const beam of BEAMS) {
      const active = stageIndex >= beam.minStage;
      const p1 = project(beam.a);
      const p2 = project(beam.b);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = active ? beam.color : "rgba(160, 165, 173, 0.14)";
      ctx.lineWidth = active ? beam.width : 1;
      ctx.stroke();
    }
  }, [angles, stageIndex]);

  return (
    <div className="relative mt-6 border border-rds-silver/20 bg-rds-carbon">
      <canvas
        ref={canvasRef}
        width={480}
        height={240}
        aria-label="Interactive 3D steel portal frame structure — drag to orbit"
        onPointerDown={(e) => {
          dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
          setAngles((prev) => ({
            yaw: prev.yaw + dx * 0.01,
            pitch: Math.max(0.05, Math.min(1.1, prev.pitch + dy * 0.008)),
          }));
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
        className="h-52 w-full cursor-grab touch-none active:cursor-grabbing"
      />
      <p className="border-t border-rds-silver/15 px-3 py-1.5 text-[10px] uppercase tracking-widest text-rds-silver/70">
        Interactive 3D Portal Frame · Drag to Orbit · Stage 0{stageIndex + 1}/08
      </p>
    </div>
  );
}
