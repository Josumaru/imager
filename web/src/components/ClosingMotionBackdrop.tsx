"use client";

import { motion } from "framer-motion";

const BARS = [
  { color: "#D4F458", width: "w-24", x: [-18, 22, -18], top: "18%", left: "6%", dur: 9 },
  { color: "#2D6BFF", width: "w-32", x: [20, -24, 20], top: "28%", right: "8%", dur: 11 },
  { color: "#FF6B35", width: "w-20", x: [-14, 18, -14], bottom: "26%", left: "14%", dur: 10 },
  { color: "#8EC3A7", width: "w-28", x: [16, -20, 16], bottom: "18%", right: "18%", dur: 12 },
] as const;

export function ClosingMotionBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#131412]">
      {/* Whisper-thin radial glow & grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(244,244,238,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,244,238,0.22) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(212,244,88,0.12), transparent 42%), radial-gradient(circle at 82% 70%, rgba(45,107,255,0.14), transparent 45%)",
        }}
      />

      {/* Slowly drifting rounded dock bars */}
      {BARS.map((bar, i) => (
        <motion.div
          key={i}
          animate={{ x: [...bar.x], y: [0, i % 2 === 0 ? -12 : 12, 0] }}
          transition={{ duration: bar.dur, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute h-3 rounded-full opacity-75 ${bar.width}`}
          style={{
            backgroundColor: bar.color,
            top: "top" in bar ? bar.top : undefined,
            bottom: "bottom" in bar ? bar.bottom : undefined,
            left: "left" in bar ? bar.left : undefined,
            right: "right" in bar ? bar.right : undefined,
          }}
        />
      ))}

      {/* Subtle orbiting outline squircle */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute -right-24 -bottom-24 h-80 w-80 rounded-[64px] border border-white/[0.08]"
      />
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -left-20 h-64 w-64 rounded-[56px] border border-white/[0.07]"
      />
    </div>
  );
}
