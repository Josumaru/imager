"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, CornerDownLeft } from "lucide-react";

const APPS = [
  {
    id: "vesper",
    query: "vesp",
    name: "Vesper Studio",
    cmd: "vesper",
    kind: "AppImage",
    color: "#FF6B35",
    ink: "#111210",
    initial: "V",
  },
  {
    id: "atelier",
    query: "atel",
    name: "Atelier Notes",
    cmd: "atelier",
    kind: "deb",
    color: "#2D6BFF",
    ink: "#FFFFFF",
    initial: "A",
  },
  {
    id: "monolith",
    query: "mono",
    name: "Monolith Reader",
    cmd: "monolith",
    kind: "tar.xz",
    color: "#D4F458",
    ink: "#111210",
    initial: "M",
  },
  {
    id: "koda",
    query: "koda",
    name: "Koda Tools",
    cmd: "koda",
    kind: "zip",
    color: "#8EC3A7",
    ink: "#111210",
    initial: "K",
  },
] as const;

export function LauncherMotionVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(4);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTypedLen(4);
      return;
    }

    let charIdx = 0;
    const word = APPS[activeIdx].query;
    setTypedLen(0);

    const typer = window.setInterval(() => {
      charIdx += 1;
      setTypedLen(charIdx);
      if (charIdx >= word.length) {
        window.clearInterval(typer);
      }
    }, 110);

    const cycler = window.setTimeout(() => {
      setActiveIdx((i) => (i + 1) % APPS.length);
    }, 2900);

    return () => {
      window.clearInterval(typer);
      window.clearTimeout(cycler);
    };
  }, [activeIdx]);

  const current = APPS[activeIdx];
  const typed = current.query.slice(0, typedLen);

  return (
    <div className="flex h-full min-h-[300px] flex-col justify-between rounded-[20px] bg-[#141513] p-5 text-[#f4f4ee] sm:p-6">
      {/* Top command palette search bar */}
      <div className="flex items-center justify-between gap-2 rounded-[14px] border border-white/15 bg-white/[0.06] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <Search className="h-4 w-4 text-[#d4f458]" strokeWidth={2} />
          <span className="font-mono-tech text-[13px] font-semibold text-[#f4f4ee]">
            {typed}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              className="ml-0.5 inline-block h-4 w-[2px] align-middle bg-[#d4f458]"
            />
          </span>
        </div>
        <span className="rounded-md border border-white/15 bg-black/40 px-2 py-0.5 font-mono-tech text-[10px] text-[#a8aa9f]">
          Vicinae
        </span>
      </div>

      {/* Live filtered launcher list */}
      <div className="my-4 space-y-2">
        {APPS.map((app, i) => {
          const isMatch = i === activeIdx;
          return (
            <motion.button
              key={app.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              animate={{
                scale: isMatch ? 1 : 0.975,
                opacity: isMatch ? 1 : 0.45,
                x: isMatch ? 0 : 0,
              }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="flex w-full cursor-pointer items-center justify-between rounded-[13px] px-3 py-2.5 text-left"
              style={{
                backgroundColor: isMatch ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.025)",
                border: isMatch ? `1px solid ${app.color}` : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center gap-3">
                <motion.span
                  animate={isMatch ? { rotate: [0, -6, 4, 0], scale: [1, 1.12, 1] } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] font-mono-tech text-[12px] font-extrabold"
                  style={{ backgroundColor: app.color, color: app.ink }}
                >
                  {app.initial}
                </motion.span>
                <div>
                  <div className="text-[13px] font-bold leading-tight text-[#f4f4ee]">
                    {app.name}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#9fa297]">
                    ~/.local/bin/{app.cmd} · .{app.kind}
                  </div>
                </div>
              </div>

              {isMatch && (
                <motion.span
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono-tech text-[10px] font-bold"
                  style={{ backgroundColor: app.color, color: app.ink }}
                >
                  Launch <CornerDownLeft className="h-3 w-3" strokeWidth={2.4} />
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Bottom animated dock strip */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
        <span className="font-mono-tech text-[10px] text-[#8b8e83]">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              icon: hicolor/{current.cmd}.svg
            </motion.span>
          </AnimatePresence>
        </span>
        <div className="flex items-center gap-1.5">
          {APPS.map((app, i) => (
            <motion.span
              key={app.id}
              animate={{
                scale: i === activeIdx ? 1.2 : 0.9,
                opacity: i === activeIdx ? 1 : 0.45,
              }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: app.color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
