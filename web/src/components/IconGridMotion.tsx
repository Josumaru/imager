"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const TILES = [
  { bg: "#D4F458", fg: "#111210", shape: "dot", label: "svg" },
  { bg: "#2D6BFF", fg: "#FFFFFF", shape: "ring", label: "png" },
  { bg: "#FF6B35", fg: "#111210", shape: "plus", label: "ico" },
  { bg: "#8EC3A7", fg: "#111210", shape: "bar", label: "256px" },
  { bg: "#111210", fg: "#D4F458", shape: "squircle", label: "hicolor" },
  { bg: "#EFE8DC", fg: "#2D6BFF", shape: "tri", label: "vector" },
  { bg: "#2D6BFF", fg: "#FF6B35", shape: "pill", label: "custom" },
  { bg: "#D4F458", fg: "#111210", shape: "cross", label: "sharp" },
  { bg: "#FF6B35", fg: "#EFE8DC", shape: "target", label: "guard" },
] as const;

export function IconGridMotion() {
  const [selected, setSelected] = useState(4);

  const renderGlyph = (shape: string, fg: string) => {
    if (shape === "dot") return <circle cx="24" cy="24" r="9" fill={fg} />;
    if (shape === "ring")
      return <circle cx="24" cy="24" r="10" stroke={fg} strokeWidth="4.5" fill="none" />;
    if (shape === "plus")
      return (
        <g fill={fg}>
          <rect x="21.5" y="12" width="5" height="24" rx="2.5" />
          <rect x="12" y="21.5" width="24" height="5" rx="2.5" />
        </g>
      );
    if (shape === "bar") return <rect x="12" y="20" width="24" height="8" rx="4" fill={fg} />;
    if (shape === "squircle")
      return (
        <rect
          x="13"
          y="13"
          width="22"
          height="22"
          rx="7"
          stroke={fg}
          strokeWidth="4"
          fill="none"
        />
      );
    if (shape === "tri")
      return (
        <polygon
          points="24,12 36,34 12,34"
          stroke={fg}
          strokeWidth="4"
          strokeLinejoin="round"
          fill="none"
        />
      );
    if (shape === "pill")
      return <rect x="13" y="18" width="22" height="12" rx="6" transform="rotate(-35 24 24)" fill={fg} />;
    if (shape === "cross")
      return (
        <g fill={fg} transform="rotate(45 24 24)">
          <rect x="21.5" y="12" width="5" height="24" rx="2.5" />
          <rect x="12" y="21.5" width="24" height="5" rx="2.5" />
        </g>
      );
    return (
      <g>
        <circle cx="24" cy="24" r="11" stroke={fg} strokeWidth="3.5" fill="none" />
        <circle cx="24" cy="24" r="4.5" fill={fg} />
      </g>
    );
  };

  return (
    <div
      className="flex h-full min-h-[340px] flex-col justify-between rounded-[28px] border p-6 sm:min-h-[400px] sm:p-8 rule"
      style={{ backgroundColor: "var(--surface-2)" }}
    >
      <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: "var(--ink-3)" }}>
        <span>icon-studio</span>
        <span style={{ color: "var(--ink)" }}>{TILES[selected].label}</span>
      </div>

      <div className="mx-auto my-5 grid w-full max-w-[270px] grid-cols-3 gap-3.5">
        {TILES.map((tile, i) => {
          const active = i === selected;
          return (
            <motion.button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              animate={{
                y: [0, -3.5, 0],
                scale: active ? 1.07 : 1,
                rotate: active ? 0 : i % 2 === 0 ? -1.5 : 1.5,
              }}
              transition={{
                y: {
                  duration: 2.6 + (i % 3) * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.14,
                },
                scale: { type: "spring", stiffness: 400, damping: 22 },
                rotate: { type: "spring", stiffness: 320, damping: 22 },
              }}
              whileHover={{ scale: 1.1, rotate: 0 }}
              whileTap={{ scale: 0.94 }}
              aria-label={`Icon style ${tile.label}`}
              className="flex aspect-square cursor-pointer items-center justify-center rounded-[18px] shadow-sm"
              style={{
                backgroundColor: tile.bg,
                boxShadow: active
                  ? "0 0 0 2.5px var(--ink), 0 12px 24px -10px rgba(0,0,0,0.28)"
                  : "0 4px 12px -6px rgba(0,0,0,0.16)",
              }}
            >
              <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">
                {renderGlyph(tile.shape, tile.fg)}
              </svg>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: "var(--ink-3)" }}>
        <span>Click any tile</span>
        <span>SVG · PNG · ICO</span>
      </div>
    </div>
  );
}
