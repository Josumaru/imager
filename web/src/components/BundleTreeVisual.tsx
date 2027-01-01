"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Folder, FileCode2, Link2, Image as ImageIcon, ShieldCheck } from "lucide-react";

const BUNDLES = [
  {
    id: "vesper",
    tab: ".AppImage",
    accent: "#FF6B35",
    folder: "~/Applications/Vesper Studio/",
    cmd: "~/.local/bin/vesper",
    desktop: "vesper.desktop",
    size: "94 MB",
    entries: [
      { name: "AppRun", note: "exec · verified", icon: "bin" },
      { name: "squashfs-root/", note: "no FUSE mount", icon: "dir" },
      { name: "vesper.svg", note: "hicolor icon", icon: "img" },
      { name: ".imager.json", note: "manifest v1", icon: "meta" },
    ],
  },
  {
    id: "atelier",
    tab: ".deb",
    accent: "#2D6BFF",
    folder: "~/Applications/Atelier Notes/",
    cmd: "~/.local/bin/atelier",
    desktop: "atelier.desktop",
    size: "42 MB",
    entries: [
      { name: "usr/bin/atelier", note: "exec · verified", icon: "bin" },
      { name: "usr/share/", note: "ar x + tar", icon: "dir" },
      { name: "atelier.png", note: "256×256 icon", icon: "img" },
      { name: ".imager.json", note: "manifest v1", icon: "meta" },
    ],
  },
  {
    id: "monolith",
    tab: ".tar.xz",
    accent: "#8EC3A7",
    folder: "~/Applications/Monolith Reader/",
    cmd: "~/.local/bin/monolith",
    desktop: "monolith.desktop",
    size: "28 MB",
    entries: [
      { name: "monolith", note: "exec · verified", icon: "bin" },
      { name: "lib/", note: "safe symlinks", icon: "dir" },
      { name: "monolith.svg", note: "hicolor icon", icon: "img" },
      { name: ".imager.json", note: "manifest v1", icon: "meta" },
    ],
  },
] as const;

export function BundleTreeVisual() {
  const [selected, setSelected] = useState(0);
  const bundle = BUNDLES[selected];

  const renderIcon = (kind: string) => {
    if (kind === "dir") return <Folder className="h-3.5 w-3.5 text-[#8ec3a7]" strokeWidth={2} />;
    if (kind === "img") return <ImageIcon className="h-3.5 w-3.5 text-[#ff6b35]" strokeWidth={2} />;
    if (kind === "meta") return <ShieldCheck className="h-3.5 w-3.5 text-[#d4f458]" strokeWidth={2} />;
    return <FileCode2 className="h-3.5 w-3.5 text-[#2d6bff]" strokeWidth={2} />;
  };

  return (
    <div className="flex h-full min-h-[300px] flex-col justify-between rounded-[20px] bg-[#141513] p-5 text-[#f4f4ee] sm:p-6">
      {/* Interactive bundle switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div className="flex items-center gap-1.5">
          {BUNDLES.map((item, idx) => {
            const active = idx === selected;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(idx)}
                className="relative cursor-pointer rounded-full px-3 py-1 font-mono-tech text-[11px] font-bold transition-colors"
                style={{ color: active ? "#111210" : "#a8aa9f" }}
              >
                {active && (
                  <motion.span
                    layoutId="bundle-tree-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: item.accent === "#2D6BFF" ? "#d4f458" : item.accent }}
                  />
                )}
                <span className="relative z-10">{item.tab}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono-tech text-[11px] text-[#7a7d72]">
          {bundle.size}
        </span>
      </div>

      {/* Animated folder tree */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bundle.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="my-5 space-y-2"
        >
          <div className="flex items-center gap-2 font-mono-tech text-[12px] font-bold text-[#d4f458]">
            <Folder className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span className="truncate">{bundle.folder}</span>
          </div>

          <div className="ml-2 space-y-2 border-l border-white/15 pl-4">
            {bundle.entries.map((entry, idx) => (
              <motion.div
                key={entry.name}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.045, duration: 0.22 }}
                className="flex items-center justify-between gap-2 rounded-[10px] bg-white/[0.045] px-3 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {renderIcon(entry.icon)}
                  <span className="truncate font-mono-tech text-[12px] font-medium text-[#f4f4ee]">
                    {entry.name}
                  </span>
                </div>
                <span className="shrink-0 font-mono-tech text-[10px] text-[#8f9286]">
                  {entry.note}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom linked outputs */}
      <div className="grid grid-cols-1 gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
        <div className="flex items-center gap-2 rounded-[10px] bg-white/[0.06] px-3 py-2 font-mono-tech text-[11px] text-[#c8cabf]">
          <Link2 className="h-3.5 w-3.5 shrink-0 text-[#d4f458]" strokeWidth={2} />
          <span className="truncate">{bundle.cmd}</span>
        </div>
        <div className="flex items-center gap-2 rounded-[10px] bg-white/[0.06] px-3 py-2 font-mono-tech text-[11px] text-[#c8cabf]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#2d6bff]" />
          <span className="truncate">{bundle.desktop}</span>
        </div>
      </div>
    </div>
  );
}
