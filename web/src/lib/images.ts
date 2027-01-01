export interface LuxuryImageSlot {
  id: string;
  src: string;
  alt: string;
  plate: string;
  aspect: string;
  ratioClass: string;
  tone: "warm" | "dark" | "stone" | "mist";
}

/**
 * Single manifest for all editorial luxury plates used on the landing page.
 * Drop your generated images into `web/public/images/<filename>` and they
 * automatically replace the quiet-luxury architectural placeholder frames.
 */
export const LUXURY_IMAGES = {
  heroVessel: {
    id: "hero-vessel",
    src: "/images/hero-vessel.webp",
    alt: "Matte charcoal Linux laptop alongside electric lime, orange, and cobalt app package tiles",
    plate: "Plate 01",
    aspect: "16:9",
    ratioClass: "aspect-[16/9]",
    tone: "warm",
  },
  craftMaterial: {
    id: "craft-material",
    src: "/images/craft-material.webp",
    alt: "Minimalist matte off-white folder tray holding four neatly organized colored app squircle blocks",
    plate: "Plate 02",
    aspect: "4:3",
    ratioClass: "aspect-[4/3]",
    tone: "stone",
  },
  autoWatch: {
    id: "auto-watch",
    src: "/images/auto-watch.webp",
    alt: "Live zero-idle systemd .path watcher status visualization",
    plate: "Plate 03",
    aspect: "4:3",
    ratioClass: "aspect-[4/3]",
    tone: "dark",
  },
  formatsStill: {
    id: "formats-still",
    src: "/images/formats-still.webp",
    alt: "Five geometric matte blocks representing different Linux package formats aligning into one slot",
    plate: "Plate 04",
    aspect: "4:3",
    ratioClass: "aspect-[4/3]",
    tone: "warm",
  },
  launcherLight: {
    id: "launcher-light",
    src: "/images/launcher-light.webp",
    alt: "Modern frameless desktop monitor displaying a clean grid of colorful rounded app launcher tiles",
    plate: "Plate 05",
    aspect: "4:3",
    ratioClass: "aspect-[4/3]",
    tone: "mist",
  },
  detailIcons: {
    id: "detail-icons",
    src: "/images/detail-icons.webp",
    alt: "Overhead flatlay grid of nine frosted acrylic and anodized aluminum geometric app icon tiles",
    plate: "Plate 06",
    aspect: "1:1",
    ratioClass: "aspect-square",
    tone: "stone",
  },
  closingHorizon: {
    id: "closing-horizon",
    src: "/images/closing-horizon.webp",
    alt: "Minimalist dark anodized dock holding precision geometric modules with lime, sage, cobalt, and orange edges",
    plate: "Plate 07",
    aspect: "21:9",
    ratioClass: "aspect-[21/9]",
    tone: "dark",
  },
} as const satisfies Record<string, LuxuryImageSlot>;
