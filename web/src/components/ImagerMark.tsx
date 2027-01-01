"use client";

import { motion } from "framer-motion";

interface ImagerMarkProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

const FOLDER_PATH =
  "M13 24C13 20.6863 15.6863 18 19 18H26.8C28.4 18 29.9 18.75 30.85 20.03L32.6 22.37C33.17 23.14 34.07 23.6 35.03 23.6H45C48.3137 23.6 51 26.2863 51 29.6V43C51 47.4183 47.4183 51 43 51H21C16.5817 51 13 47.4183 13 43V24Z";

export function ImagerMark({
  size = 28,
  animated = false,
  className = "",
}: ImagerMarkProps) {
  if (!animated) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" rx="16" fill="#111210" />
        <rect
          x="19"
          y="10"
          width="24"
          height="24"
          rx="7"
          transform="rotate(10 31 22)"
          fill="#D4F458"
        />
        <path d={FOLDER_PATH} fill="#FBFBF8" />
        <rect x="24" y="34" width="16" height="4.5" rx="2.25" fill="#111210" />
        <circle cx="43.5" cy="36.25" r="2.75" fill="#FF6B35" />
      </svg>
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      whileHover="hover"
      initial="rest"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#111210" />
      <motion.rect
        x="19"
        y="10"
        width="24"
        height="24"
        rx="7"
        fill="#D4F458"
        variants={{
          rest: { y: 0, rotate: 10 },
          hover: {
            y: 4,
            rotate: 2,
            transition: { type: "spring", stiffness: 360, damping: 20 },
          },
        }}
        style={{ transformOrigin: "31px 22px" }}
      />
      <path d={FOLDER_PATH} fill="#FBFBF8" />
      <rect x="24" y="34" width="16" height="4.5" rx="2.25" fill="#111210" />
      <motion.circle
        cx="43.5"
        cy="36.25"
        r="2.75"
        fill="#FF6B35"
        variants={{
          rest: { scale: 1 },
          hover: {
            scale: 1.25,
            transition: { type: "spring", stiffness: 420, damping: 18 },
          },
        }}
        style={{ transformOrigin: "43.5px 36.25px" }}
      />
    </motion.svg>
  );
}
