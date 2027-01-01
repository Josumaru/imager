"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Terminal, Folder, Sparkles } from "lucide-react";
import { ImagerMark } from "./ImagerMark";

const PACKAGES = [
  {
    id: "appimage",
    file: "Vesper-2.4.AppImage",
    app: "Vesper Studio",
    cmd: "vesper",
    ext: ".AppImage",
    color: "#FF6B35",
    ink: "#111210",
    size: "94 MB",
    method: "--appimage-extract",
  },
  {
    id: "deb",
    file: "atelier_1.8.deb",
    app: "Atelier Notes",
    cmd: "atelier",
    ext: ".deb",
    color: "#2D6BFF",
    ink: "#FFFFFF",
    size: "42 MB",
    method: "ar x + tar",
  },
  {
    id: "tar",
    file: "monolith-0.9.tar.xz",
    app: "Monolith Reader",
    cmd: "monolith",
    ext: ".tar.xz",
    color: "#8EC3A7",
    ink: "#111210",
    size: "28 MB",
    method: "tar -xJf",
  },
  {
    id: "zip",
    file: "koda-cli-1.2.zip",
    app: "Koda Tools",
    cmd: "koda",
    ext: ".zip",
    color: "#111210",
    ink: "#F4F4EE",
    size: "16 MB",
    method: "7z / unzip",
  },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroMotionScene() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [phase, setPhase] = useState<"flying" | "unpack" | "done">("flying");
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    setPhase("flying");
    const t1 = window.setTimeout(() => setPhase("unpack"), 680);
    const t2 = window.setTimeout(() => setPhase("done"), 1380);
    const t3 = autoPlay
      ? window.setTimeout(() => {
          setActiveIdx((i) => (i + 1) % PACKAGES.length);
        }, 3100)
      : undefined;

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (t3) window.clearTimeout(t3);
    };
  }, [activeIdx, autoPlay]);

  const current = PACKAGES[activeIdx];

  return (
    <div
      className="relative overflow-hidden rounded-[22px] p-5 text-[var(--hero-ink)] sm:rounded-[26px] sm:p-8 lg:p-10"
      style={{
        backgroundColor: "var(--hero-bg)",
        backgroundImage:
          "radial-gradient(var(--hero-dot) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Top chrome strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B35]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4F458]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2D6BFF]" />
          <span className="ml-2 font-mono-tech text-[11px] font-medium text-[var(--hero-muted)]">
            live-pipeline.imager
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((v) => !v)}
          className="hero-toggle cursor-pointer rounded-full border px-3 py-1 font-mono-tech text-[11px] font-semibold transition-colors"
        >
          {autoPlay ? "● Auto loop" : "○ Paused"}
        </button>
      </div>

      {/* Main 3-stage interactive motion stage */}
      <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-4">
        {/* LEFT: ~/Downloads package selector pills */}
        <div className="relative z-10 flex flex-col gap-2.5 lg:col-span-4">
          <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-[var(--hero-muted)]">
            <span>~/Downloads</span>
            <span>click to drop</span>
          </div>

          {PACKAGES.map((pkg, i) => {
            const isActive = i === activeIdx;
            return (
              <motion.button
                key={pkg.id}
                type="button"
                onClick={() => {
                  setActiveIdx(i);
                  setAutoPlay(false);
                }}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className="relative flex cursor-pointer items-center justify-between overflow-hidden rounded-[16px] border px-3.5 py-3 text-left transition-shadow"
                style={{
                  backgroundColor: isActive ? pkg.color : "var(--hero-raised)",
                  color: isActive ? pkg.ink : "var(--hero-ink)",
                  borderColor: isActive ? "var(--hero-ink)" : "var(--hero-border)",
                  boxShadow: isActive
                    ? "0 10px 24px -10px var(--hero-shadow)"
                    : "0 2px 6px var(--hero-shadow)",
                }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-3 w-3 shrink-0 rounded-[4px]"
                    style={{
                      backgroundColor: isActive ? pkg.ink : pkg.color,
                      opacity: isActive ? 0.25 : 1,
                    }}
                  />
                  <div className="min-w-0">
                    <div className="truncate font-mono-tech text-[12px] font-bold">
                      {pkg.file}
                    </div>
                    <div
                      className="font-mono-tech text-[10px]"
                      style={{ opacity: isActive ? 0.8 : 0.55 }}
                    >
                      {pkg.size} · {pkg.method}
                    </div>
                  </div>
                </div>
                <span className="font-mono-tech text-[10px] font-bold opacity-75">
                  {pkg.ext}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* CENTER: Animated Drop Vessel (ImagerMark + Flying Tile + Dashed Flow) */}
        <div className="relative flex min-h-[210px] flex-col items-center justify-center lg:col-span-4">
          {/* Horizontal dashed connectors (desktop) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-12 w-full -translate-y-1/2 lg:block"
            viewBox="0 0 320 48"
            fill="none"
          >
            <path
              d="M 4 24 H 112"
              stroke="var(--hero-line)"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="dash-flow"
            />
            <path
              d="M 208 24 H 316"
              stroke="var(--hero-line)"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="dash-flow"
            />
          </svg>

          {/* Flying package tile arcing into the central vessel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-${phase === "flying" ? "fly" : "land"}`}
              initial={{ y: -38, x: -34, scale: 0.72, rotate: -14, opacity: 0 }}
              animate={
                phase === "flying"
                  ? { y: -14, x: 0, scale: 1, rotate: -6, opacity: 1 }
                  : { y: 12, x: 0, scale: 0.55, rotate: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, ease: EASE }}
              className="pointer-events-none absolute top-3 z-20 rounded-[12px] border-2 border-[var(--hero-ink)] px-3 py-1.5 font-mono-tech text-[11px] font-bold shadow-md"
              style={{ backgroundColor: current.color, color: current.ink }}
            >
              {current.ext}
            </motion.div>
          </AnimatePresence>

          {/* Central pulsing folder vessel */}
          <motion.div
            animate={
              phase === "unpack"
                ? { scale: [1, 1.08, 0.98, 1.02, 1], rotate: [0, -3, 3, 0] }
                : { scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.55, ease: EASE }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Outer expanding ripple on unpack */}
            {phase !== "flying" && (
              <motion.span
                key={`pulse-${current.id}-${phase}`}
                initial={{ scale: 0.85, opacity: 0.55 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="pointer-events-none absolute top-0 h-20 w-20 rounded-[24px] border-2"
                style={{ borderColor: current.color }}
              />
            )}
            <div
              className="rounded-[24px] p-2 shadow-[0_18px_40px_-14px_var(--hero-shadow)] ring-1 ring-[var(--hero-border)]"
              style={{ backgroundColor: "var(--hero-raised)" }}
            >
              <ImagerMark size={68} animated />
            </div>
            <div
              className="mt-3 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold"
              style={{ backgroundColor: "var(--hero-deep)", color: "var(--hero-deep-ink)" }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    phase === "done"
                      ? "#8ec3a7"
                      : phase === "unpack"
                        ? "#d4f458"
                        : "#ff6b35",
                }}
              />
              <span>
                {phase === "flying"
                  ? "catching file…"
                  : phase === "unpack"
                    ? `unpacking ${current.ext}`
                    : "ready in launcher"}
              </span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Live Wired Outputs (Folder, PATH, Launcher Icon) */}
        <div className="relative z-10 flex flex-col gap-2.5 lg:col-span-4">
          <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-[var(--hero-muted)]">
            <span>Result</span>
            <span className="text-[var(--ok)]">
              {phase === "done" ? "3/3 wired" : "syncing…"}
            </span>
          </div>

          {[
            {
              icon: Folder,
              label: "Bundle folder",
              val: `~/Applications/${current.app}`,
              active: phase === "unpack" || phase === "done",
              chip: current.color,
            },
            {
              icon: Terminal,
              label: "PATH symlink",
              val: `~/.local/bin/${current.cmd}`,
              active: phase === "done",
              chip: "#2D6BFF",
            },
            {
              icon: Sparkles,
              label: "Desktop entry",
              val: `${current.cmd}.desktop + real icon`,
              active: phase === "done",
              chip: "#8EC3A7",
            },
          ].map((out, i) => {
            const Icon = out.icon;
            return (
              <motion.div
                key={out.label}
                animate={{
                  y: out.active ? 0 : 4,
                  opacity: out.active ? 1 : 0.45,
                  scale: out.active ? 1 : 0.985,
                }}
                transition={{ duration: 0.32, delay: i * 0.05, ease: EASE }}
                className="flex items-center justify-between rounded-[16px] border px-3.5 py-3 shadow-[0_2px_10px_var(--hero-shadow)]"
                style={{
                  backgroundColor: "var(--hero-raised)",
                  borderColor: "var(--hero-border)",
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                    style={{
                      backgroundColor: out.active ? out.chip : "var(--hero-soft)",
                      color:
                        out.active && (out.chip === "#2D6BFF" || out.chip === "#111210")
                          ? "#ffffff"
                          : "var(--hero-ink)",
                    }}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[var(--hero-muted)]">
                      {out.label}
                    </div>
                    <div className="truncate font-mono-tech text-[12px] font-bold text-[var(--hero-ink)]">
                      {out.val}
                    </div>
                  </div>
                </div>
                {out.active && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ok-bg)] text-[var(--ok)]"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </motion.span>
                )}
              </motion.div>
            );
          })}

          {/* Mini Launcher Dock preview */}
          <div
            className="mt-1 flex items-center justify-between rounded-[16px] px-4 py-2.5"
            style={{ backgroundColor: "var(--hero-deep)", color: "var(--hero-deep-ink)" }}
          >
            <span className="font-mono-tech text-[10px] text-[var(--hero-deep-muted)]">
              Vicinae / rofi / GNOME
            </span>
            <div className="flex items-center gap-1.5">
              {PACKAGES.map((pkg, i) => {
                const popped = i === activeIdx && phase === "done";
                return (
                  <motion.span
                    key={pkg.id}
                    animate={{
                      scale: popped ? 1.28 : 1,
                      y: popped ? -3 : 0,
                      opacity: i <= activeIdx || phase === "done" ? 1 : 0.35,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className="flex h-6 w-6 items-center justify-center rounded-[7px] font-mono-tech text-[10px] font-extrabold"
                    style={{ backgroundColor: pkg.color, color: pkg.ink }}
                  >
                    {pkg.app.slice(0, 1)}
                  </motion.span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
