"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Check, RotateCcw, Folder, ArrowRight } from "lucide-react";
import type { CopyBundle } from "@/lib/i18n";

interface InteractiveStageProps {
  copy: CopyBundle["stage"];
}

type SampleItem = CopyBundle["stage"]["samples"][number];

const EASE = [0.22, 1, 0.36, 1] as const;

export function InteractiveStage({ copy }: InteractiveStageProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isOverDrop, setIsOverDrop] = useState(false);
  const [activeJob, setActiveJob] = useState<{ item: SampleItem; step: number } | null>(null);
  const [installed, setInstalled] = useState<SampleItem[]>([]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerInstall = (item: SampleItem) => {
    if (installed.some((i) => i.id === item.id) || activeJob?.item.id === item.id) {
      return;
    }
    clearTimers();
    setActiveJob({ item, step: 0 });

    const stepDelays = [280, 600, 920, 1240];
    stepDelays.forEach((ms, idx) => {
      const t = window.setTimeout(() => {
        if (idx < stepDelays.length - 1) {
          setActiveJob({ item, step: idx + 1 });
        } else {
          setInstalled((prev) =>
            prev.some((p) => p.id === item.id) ? prev : [...prev, item],
          );
          setActiveJob(null);
        }
      }, ms);
      timersRef.current.push(t);
    });
  };

  const reset = () => {
    clearTimers();
    setActiveJob(null);
    setInstalled([]);
    setIsOverDrop(false);
    setDraggingId(null);
  };

  const stepLabels = [
    copy.steps.extract,
    copy.steps.bundle,
    copy.steps.link,
    copy.steps.launcher,
  ];

  return (
    <div className="grid grid-cols-1 border-t border-b rule lg:grid-cols-12">
      {/* Left rail: source downloads */}
      <div className="flex flex-col justify-between border-b py-6 pr-0 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-8 rule">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[13px]" style={{ color: "var(--ink-2)" }}>
              {copy.hint}
            </span>
            {(installed.length > 0 || activeJob) && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] transition-opacity hover:opacity-70"
                style={{ color: "var(--ink-3)" }}
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                {copy.reset}
              </button>
            )}
          </div>

          <div className="divide-y border-t rule">
            {copy.samples.map((sample) => {
              const done = installed.some((i) => i.id === sample.id);
              const running = activeJob?.item.id === sample.id;

              return (
                <button
                  key={sample.id}
                  type="button"
                  draggable={!done && !running}
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", sample.id);
                    setDraggingId(sample.id);
                  }}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setIsOverDrop(false);
                  }}
                  onClick={() => triggerInstall(sample)}
                  disabled={done || running}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-[var(--surface-2)]/60 disabled:cursor-default disabled:opacity-50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border rule"
                      style={{
                        backgroundColor: "var(--surface)",
                        color: done ? "var(--ok)" : "var(--ink-2)",
                      }}
                    >
                      {done ? (
                        <Check className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <Package className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="truncate font-mono-tech text-[13px]"
                        style={{ color: "var(--ink)" }}
                      >
                        {sample.file}
                      </div>
                      <div className="mt-0.5 text-[12px]" style={{ color: "var(--ink-3)" }}>
                        {sample.size} · {sample.kind}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    style={{ color: done ? "var(--ok)" : "var(--ink-3)" }}
                    strokeWidth={1.5}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 font-mono-tech text-[12px]" style={{ color: "var(--ink-3)" }}>
          ~/Downloads → ~/Applications
        </p>
      </div>

      {/* Right surface: ~/Applications target */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsOverDrop(true);
        }}
        onDragLeave={() => setIsOverDrop(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsOverDrop(false);
          const id = e.dataTransfer.getData("text/plain") || draggingId;
          const match = copy.samples.find((s) => s.id === id);
          if (match) triggerInstall(match);
        }}
        className="flex min-h-[300px] flex-col justify-between py-6 pl-0 transition-colors duration-200 lg:col-span-7 lg:pl-8"
        style={{
          backgroundColor: isOverDrop ? "var(--surface-2)" : "transparent",
        }}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Folder className="h-4 w-4" style={{ color: "var(--ink-2)" }} strokeWidth={1.5} />
            <span className="font-mono-tech text-[13px]" style={{ color: "var(--ink)" }}>
              {copy.dropTitle}
            </span>
          </div>
          <span className="font-mono-tech text-[12px]" style={{ color: "var(--ink-3)" }}>
            {installed.length}/{copy.samples.length}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeJob ? (
              <motion.div
                key={`job-${activeJob.item.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="space-y-4"
              >
                <div className="text-[20px] font-medium tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
                  {activeJob.item.app}
                </div>
                <div className="divide-y border-t border-b rule">
                  {stepLabels.map((label, i) => {
                    const done = i <= activeJob.step;
                    return (
                      <div
                        key={label}
                        className="flex items-center justify-between py-2.5 text-[13px]"
                        style={{ color: done ? "var(--ink)" : "var(--ink-3)" }}
                      >
                        <span className="font-medium">{label}</span>
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold"
                          style={{
                            backgroundColor: done ? "var(--ok-bg)" : "var(--surface-2)",
                            color: done ? "var(--ok)" : "var(--ink-3)",
                          }}
                        >
                          {done ? "done" : "pending"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ) : installed.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-start justify-center rounded-[16px] border border-dashed px-6 py-12 rule-strong"
              >
                <span className="text-[15px] font-medium" style={{ color: "var(--ink)" }}>
                  {isOverDrop ? copy.dropActive : copy.dropIdle}
                </span>
                <span className="mt-1 text-[13px]" style={{ color: "var(--ink-3)" }}>
                  {copy.emptyState}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="divide-y border-t border-b rule"
              >
                <AnimatePresence>
                  {installed.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border text-[13px] font-medium rule"
                          style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}
                        >
                          {item.app.slice(0, 1)}
                        </div>
                        <div>
                          <div className="text-[14px] font-medium" style={{ color: "var(--ink)" }}>
                            {item.app}
                          </div>
                          <div className="font-mono-tech text-[12px]" style={{ color: "var(--ink-3)" }}>
                            ~/Applications/{item.app}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:items-end">
                        <span className="font-mono-tech text-[12px]" style={{ color: "var(--ink-2)" }}>
                          ~/.local/bin/{item.cmd}
                        </span>
                <span
                  className="font-mono-tech rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{ backgroundColor: "var(--ok-bg)", color: "var(--ok)" }}
                >
                  .desktop registered
                </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between font-mono-tech text-[12px]" style={{ color: "var(--ink-3)" }}>
          <span>{copy.installedLabel}</span>
          <span>~/.local/share/applications</span>
        </div>
      </div>
    </div>
  );
}
