"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const LANES = [
  { ext: ".AppImage", method: "--appimage-extract", color: "#FF6B35", ink: "#111210", delay: 0 },
  { ext: ".deb", method: "ar x + tar", color: "#2D6BFF", ink: "#FFFFFF", delay: 0.35 },
  { ext: ".tar.gz", method: "tar -xzf", color: "#D4F458", ink: "#111210", delay: 0.7 },
  { ext: ".tar.xz", method: "tar -xJf", color: "#8EC3A7", ink: "#111210", delay: 1.05 },
  { ext: ".zip", method: "7z / unzip", color: "#EFE8DC", ink: "#111210", delay: 1.4 },
] as const;

export function FormatPipelineVisual() {
  return (
    <div
      className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] border p-6 sm:min-h-[400px] sm:p-8 rule"
      style={{ backgroundColor: "var(--surface)" }}
    >
      <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: "var(--ink-3)" }}>
        <span>unified-extract.pipe</span>
        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-semibold" style={{ backgroundColor: "var(--ok-bg)", color: "var(--ok)" }}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          no sudo · no FUSE
        </span>
      </div>

      {/* 5 animated lanes converging into one single unified bundle */}
      <div className="my-6 flex flex-col gap-3">
        {LANES.map((lane) => (
          <div key={lane.ext} className="grid grid-cols-12 items-center gap-2 sm:gap-3">
            {/* Source format pill */}
            <div className="col-span-4 sm:col-span-3">
              <span
                className="inline-flex w-full items-center justify-center rounded-full px-2.5 py-1.5 font-mono-tech text-[11px] font-bold"
                style={{
                  backgroundColor: lane.color,
                  color: lane.ink,
                  border: lane.color === "#EFE8DC" ? "1px solid rgba(17,18,16,0.14)" : "none",
                }}
              >
                {lane.ext}
              </span>
            </div>

            {/* Animated conveyor track with traveling packet dot */}
            <div className="relative col-span-5 h-[3px] overflow-hidden rounded-full sm:col-span-6" style={{ backgroundColor: "var(--surface-2)" }}>
              <motion.span
                animate={{ x: ["-10%", "110%"] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: lane.delay,
                }}
                className="absolute top-0 left-0 h-full w-1/3 rounded-full"
                style={{ backgroundColor: lane.color === "#EFE8DC" ? "var(--ink)" : lane.color }}
              />
            </div>

            {/* Normalized output */}
            <div className="col-span-3 flex items-center justify-end gap-1 font-mono-tech text-[10px]" style={{ color: "var(--ink-2)" }}>
              <span className="hidden truncate sm:inline">{lane.method}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" strokeWidth={2} />
            </div>
          </div>
        ))}
      </div>

      {/* Unified destination bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-[16px] px-4 py-3 font-mono-tech text-[12px]"
        style={{ backgroundColor: "#111210", color: "#f4f4ee" }}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d4f458] text-[#111210]">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="font-bold">~/Applications/&lt;App&gt;/</span>
        </div>
        <span className="text-[11px] text-[#9fa297]">identical structure every time</span>
      </div>
    </div>
  );
}
