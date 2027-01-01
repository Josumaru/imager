"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STATES = [
  {
    key: "sleep",
    badge: "INACTIVE · SLEEPING",
    dot: "#8ec3a7",
    line: "kernel inotify watching ~/Applications",
    cpu: "0.0%",
    mem: "0 MB",
    activeNode: 0,
  },
  {
    key: "event",
    badge: "IN_MOVED_TO",
    dot: "#ff6b35",
    line: "detected Vesper-2.4.AppImage (94 MB)",
    cpu: "0.1%",
    mem: "2 MB",
    activeNode: 1,
  },
  {
    key: "scan",
    badge: "EXEC · ONESHOT",
    dot: "#d4f458",
    line: "imager scan --wait --notify → linked ~/.local/bin",
    cpu: "4.2%",
    mem: "14 MB",
    activeNode: 2,
  },
  {
    key: "done",
    badge: "DONE · EXITED",
    dot: "#2d6bff",
    line: "process exited — back to zero idle load",
    cpu: "0.0%",
    mem: "0 MB",
    activeNode: 3,
  },
] as const;

const NODES = ["inotify", "settle", "install", "exit"] as const;

export function AutoWatchVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setStep((s) => (s + 1) % STATES.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const current = STATES[step];

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden bg-[#161714] p-7 sm:p-10 lg:min-h-[480px]">
      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(244,244,238,0.45) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top unit label */}
      <div className="relative flex items-center justify-between font-mono-tech text-[11px] text-[#a5a79c]">
        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1">
          imager-watch.path
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/30 px-3 py-1 text-[#f4f4ee]">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: current.dot,
              boxShadow: `0 0 10px ${current.dot}`,
            }}
          />
          {current.badge}
        </span>
      </div>

      {/* Center matte sensor puck & concentric pulse rings */}
      <div className="relative my-8 flex flex-1 items-center justify-center">
        <motion.div
          key={`ring-a-${current.key}`}
          initial={{ scale: 0.72, opacity: 0.55 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute h-40 w-40 rounded-full border"
          style={{ borderColor: current.dot }}
        />
        <div className="pointer-events-none absolute h-44 w-44 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute h-60 w-60 rounded-full border border-white/[0.04]" />

        {/* Matte machined aluminum puck */}
        <div
          className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white/15"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, #2b2d27 0%, #151613 68%, #0d0e0c 100%)",
            boxShadow:
              "0 24px 50px -16px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.12)",
          }}
        >
          <span
            className="mb-2.5 h-3 w-3 rounded-full transition-all duration-300"
            style={{
              backgroundColor: current.dot,
              boxShadow: `0 0 16px ${current.dot}, 0 0 4px #ffffff`,
            }}
          />
          <span className="font-mono-tech text-[18px] font-bold text-[#f4f4ee]">
            {current.cpu}
          </span>
          <span className="mt-0.5 font-mono-tech text-[10px] tracking-[0.08em] text-[#8d9085]">
            {current.mem}
          </span>
        </div>
      </div>

      {/* Bottom pipeline trace */}
      <div className="relative space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {NODES.map((node, i) => {
            const active = i === current.activeNode;
            const past = i < current.activeNode;
            return (
              <div key={node} className="flex flex-col gap-1.5">
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={false}
                    animate={{ width: active || past ? "100%" : "0%" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: active ? current.dot : "#8ec3a7",
                    }}
                  />
                </div>
                <span
                  className="font-mono-tech text-[10px] uppercase tracking-[0.06em]"
                  style={{ color: active ? "#f4f4ee" : "#76796e" }}
                >
                  {node}
                </span>
              </div>
            );
          })}
        </div>

        <div className="h-6 overflow-hidden border-t border-white/10 pt-3 font-mono-tech text-[12px] text-[#c5c7bc]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="truncate"
            >
              $ {current.line}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
