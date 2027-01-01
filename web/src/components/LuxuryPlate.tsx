import type { LuxuryImageSlot } from "@/lib/images";

interface LuxuryPlateProps {
  slot: LuxuryImageSlot;
  className?: string;
  objectPosition?: string;
  priority?: boolean;
}

export function LuxuryPlate({
  slot,
  className = "",
  objectPosition = "center",
  priority = false,
}: LuxuryPlateProps) {
  return (
    <div
      className={`group relative overflow-hidden ${slot.ratioClass} ${className}`}
      style={{ backgroundColor: "var(--surface-2)" }}
    >
      <img
        src={slot.src}
        alt={slot.alt}
        loading="eager"
        fetchPriority={priority ? "high" : "auto"}
        decoding="sync"
        style={{ objectPosition }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
