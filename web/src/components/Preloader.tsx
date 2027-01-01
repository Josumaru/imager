"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ImagerMark } from "./ImagerMark";

interface PreloaderProps {
  onLift?: () => void;
  onDone: () => void;
}

export function Preloader({ onLift, onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setGone(true);
      onLift?.();
      onDone();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fallbackTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setGone(true);
      onLift?.();
      onDone();
    }, 2400);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(fallbackTimer);
          document.body.style.overflow = prevOverflow;
          setGone(true);
          onDone();
        },
      });

      // Corners glide in to assemble around the Imager mark
      tl.fromTo(
        ".pre-tl",
        { x: -160, y: -120, rotate: -32, scale: 0.6, opacity: 0 },
        { x: 0, y: 0, rotate: -10, scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" },
        0,
      )
        .fromTo(
          ".pre-tr",
          { x: 160, y: -120, rotate: 28, scale: 0.6, opacity: 0 },
          { x: 0, y: 0, rotate: 12, scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" },
          0.05,
        )
        .fromTo(
          ".pre-bl",
          { x: -160, y: 120, rotate: -24, scale: 0.6, opacity: 0 },
          { x: 0, y: 0, rotate: 8, scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" },
          0.08,
        )
        .fromTo(
          ".pre-br",
          { x: 160, y: 120, rotate: 30, scale: 0.6, opacity: 0 },
          { x: 0, y: 0, rotate: -8, scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" },
          0.1,
        )
        // Lock cleanly into center mark
        .fromTo(
          ".pre-core",
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.7)" },
          0.26,
        )
        .fromTo(
          ".pre-word",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, ease: "power3.out" },
          0.38,
        )
        // Collapse corner shapes inward into core
        .to(
          ".pre-shape",
          { x: 0, y: 0, scale: 0.25, opacity: 0, duration: 0.34, ease: "power3.in" },
          0.74,
        )
        // Wipe flat lime curtain smoothly upward & cue hero entrance
        .call(() => onLift?.(), [], 0.96)
        .to(
          rootRef.current,
          { yPercent: -100, duration: 0.62, ease: "expo.inOut" },
          0.95,
        );
    }, rootRef);

    return () => {
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [onLift, onDone]);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--lime)", color: "var(--lime-ink)" }}
    >
      <div className="relative flex h-44 w-44 items-center justify-center">
        {/* 4 geometric shapes converging from corners */}
        <span
          className="pre-shape pre-tl absolute top-2 left-2 h-11 w-11 rounded-[12px]"
          style={{ backgroundColor: "var(--orange)" }}
        />
        <span
          className="pre-shape pre-tr absolute top-2 right-2 h-11 w-11 rounded-full"
          style={{ backgroundColor: "var(--blue)" }}
        />
        <span
          className="pre-shape pre-bl absolute bottom-2 left-2 h-11 w-11 rounded-full border-2 border-[#111210]"
          style={{ backgroundColor: "#ffffff" }}
        />
        <span
          className="pre-shape pre-br absolute right-2 bottom-2 h-11 w-11 rounded-[12px]"
          style={{ backgroundColor: "var(--sage)" }}
        />

        <div className="pre-core relative z-10 flex items-center justify-center">
          <ImagerMark size={64} />
        </div>
      </div>

      <div className="pre-word mt-2 flex items-center gap-2">
        <span className="text-[22px] font-extrabold tracking-[-0.04em] text-[#111210]">
          Imager
        </span>
        <span className="font-hand text-[22px] text-[#111210]/70">for Linux</span>
      </div>
    </div>
  );
}
