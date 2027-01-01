"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ImagerMark } from "./ImagerMark";
import type { CopyBundle } from "@/lib/i18n";

interface DesktopPreviewProps {
  copy: CopyBundle["appPreview"];
}

export function DesktopPreview({ copy }: DesktopPreviewProps) {
  const [selectedId, setSelectedId] = useState(copy.sampleApps[0].id);
  const [query, setQuery] = useState("");

  const filtered = copy.sampleApps.filter(
    (app) =>
      app.name.toLowerCase().includes(query.toLowerCase()) ||
      app.cmd.toLowerCase().includes(query.toLowerCase()) ||
      app.kind.toLowerCase().includes(query.toLowerCase()),
  );

  const selected =
    copy.sampleApps.find((a) => a.id === selectedId) ?? copy.sampleApps[0];

  return (
    <div
      className="overflow-hidden rounded-[22px] border rule"
      style={{
        backgroundColor: "var(--surface)",
        boxShadow: "0 24px 64px -32px rgba(0, 0, 0, 0.24)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex h-10 items-center justify-between border-b px-4 rule"
        style={{ backgroundColor: "var(--surface-2)" }}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full opacity-25" style={{ backgroundColor: "var(--ink)" }} />
          <span className="h-2.5 w-2.5 rounded-full opacity-25" style={{ backgroundColor: "var(--ink)" }} />
          <span className="h-2.5 w-2.5 rounded-full opacity-25" style={{ backgroundColor: "var(--ink)" }} />
        </div>
        <span className="text-[12px]" style={{ color: "var(--ink-3)" }}>
          Imager
        </span>
        <span className="w-10" />
      </div>

      {/* App layout mirroring src/gui.blood */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        <aside
          className="flex flex-col gap-4 border-b p-5 md:col-span-4 md:border-r md:border-b-0 rule"
          style={{ backgroundColor: "var(--surface-2)" }}
        >
          <div className="flex items-center gap-2.5">
            <ImagerMark size={26} />
            <div>
              <div className="text-[14px] font-medium leading-tight" style={{ color: "var(--ink)" }}>
                Imager
              </div>
              <div className="text-[11px]" style={{ color: "var(--ink-3)" }}>
                Linux app manager
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <div
              className="flex h-8 flex-1 items-center justify-center rounded-full text-[12px] font-semibold"
              style={{ backgroundColor: "var(--primary-bg)", color: "var(--primary-ink)" }}
            >
              Add app
            </div>
            <div
              className="flex h-8 items-center justify-center rounded-full border px-3 text-[12px] font-semibold rule"
              style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}
            >
              Scan
            </div>
          </div>

          <div
            className="flex h-8 items-center gap-2 rounded-[6px] border px-2.5 rule"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <Search className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--ink-3)" }} strokeWidth={1.5} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full bg-transparent text-[12px] outline-none placeholder:opacity-65"
              style={{ color: "var(--ink)" }}
            />
          </div>

          <div className="flex items-center justify-between text-[12px]" style={{ color: "var(--ink-3)" }}>
            <span>{copy.sidebarTitle}</span>
            <span className="font-mono-tech">{filtered.length}</span>
          </div>

          <div className="flex flex-col gap-1">
            {filtered.map((app) => {
              const active = app.id === selected.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedId(app.id)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors"
                  style={{
                    backgroundColor: active ? "var(--surface)" : "transparent",
                    boxShadow: active ? "inset 0 0 0 1px var(--border-strong)" : "none",
                  }}
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border text-[12px] font-medium rule"
                    style={{ backgroundColor: "var(--surface-2)", color: "var(--ink)" }}
                  >
                    {app.initial}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium" style={{ color: "var(--ink)" }}>
                      {app.name}
                    </div>
                    <div className="truncate font-mono-tech text-[11px]" style={{ color: "var(--ink-3)" }}>
                      {app.cmd}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-auto flex flex-col gap-1.5 border-t pt-4 font-mono-tech text-[11px] rule">
            <div style={{ color: "var(--ok)" }}>{copy.pathReady}</div>
            <div style={{ color: "var(--ink-3)" }}>{copy.watchOn}</div>
          </div>
        </aside>

        <div className="flex flex-col gap-5 p-6 md:col-span-8 md:p-8" style={{ backgroundColor: "var(--bg)" }}>
          <div className="flex flex-col justify-between gap-4 border-b pb-5 sm:flex-row sm:items-center rule">
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border text-[18px] font-medium rule-strong"
                style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}
              >
                {selected.initial}
              </div>
              <div>
                <div className="text-[18px] font-medium tracking-[-0.015em]" style={{ color: "var(--ink)" }}>
                  {selected.name}
                </div>
                <div className="mt-0.5 font-mono-tech text-[12px]" style={{ color: "var(--ink-3)" }}>
                  v{selected.version} · {selected.kind} · {selected.size}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <div
                className="flex h-8 items-center justify-center rounded-full px-4 text-[12px] font-semibold"
                style={{ backgroundColor: "var(--primary-bg)", color: "var(--primary-ink)" }}
              >
                {copy.launch}
              </div>
              <div
                className="flex h-8 items-center justify-center rounded-full border px-3.5 text-[12px] font-semibold rule"
                style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}
              >
                {copy.folder}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 text-[12px]" style={{ color: "var(--ink-2)" }}>
                {copy.renameLabel}
              </div>
              <div
                className="rounded-[6px] border px-3 py-2 text-[13px] rule"
                style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}
              >
                {selected.name}
              </div>
            </div>
            <div>
              <div className="mb-1.5 text-[12px]" style={{ color: "var(--ink-2)" }}>
                {copy.commandLabel}
              </div>
              <div
                className="rounded-[6px] border px-3 py-2 font-mono-tech text-[12px] rule"
                style={{ backgroundColor: "var(--surface)", color: "var(--ink)" }}
              >
                {selected.cmd}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center rule">
            <div className="min-w-0">
              <div className="text-[12px]" style={{ color: "var(--ink-2)" }}>
                {copy.iconLabel}
              </div>
              <div className="mt-0.5 truncate font-mono-tech text-[11px]" style={{ color: "var(--ink-3)" }}>
                {selected.iconPath}
              </div>
            </div>
            <div
              className="inline-flex h-8 shrink-0 items-center justify-center rounded-[6px] border px-3 text-[12px] font-medium"
              style={{
                backgroundColor: "var(--err-bg)",
                color: "var(--err)",
                borderColor: "color-mix(in srgb, var(--err) 28%, transparent)",
              }}
            >
              {copy.uninstall}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
