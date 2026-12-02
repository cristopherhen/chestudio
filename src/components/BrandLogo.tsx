import { useId } from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  layout?: "horizontal" | "stacked" | "mark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({ layout = "horizontal", size = "md", className }: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ch-grad-${uid}`;
  const maskId = `ch-mask-${uid}`;

  const markSizes = {
    sm: "h-8 w-auto",
    md: "h-10 w-auto",
    lg: "h-16 w-auto",
  };

  const mark = (
    <svg
      viewBox="0 0 124 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn(markSizes[size], "shrink-0")}
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="92" x2="112" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.46 0.115 270)" />
          <stop offset="52%" stopColor="oklch(0.60 0.125 268)" />
          <stop offset="100%" stopColor="oklch(0.75 0.125 265)" />
        </linearGradient>
        <mask id={maskId}>
          <rect width="124" height="104" fill="black" />
          {/* Outer unified silhouette */}
          <g
            stroke="white"
            strokeWidth="12.5"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            fill="none"
          >
            {/* Geometric C flowing diagonally upward through H toward the arrow */}
            <path d="M 51 35 A 25 25 0 1 0 55 75 L 97 25" />
            {/* H left vertical stem */}
            <path d="M 65 20 L 65 89" />
            {/* H horizontal crossbar */}
            <path d="M 65 59 L 94 59" />
            {/* H right vertical stem */}
            <path d="M 94 42 L 94 89" />
          </g>
          {/* Arrowhead outer triangle */}
          <polygon
            points="111,10 78,18 106,42"
            fill="white"
            stroke="white"
            strokeWidth="3"
            strokeLinejoin="miter"
          />
          {/* Inner cutout creating the double-line hollow monogram */}
          <g
            stroke="black"
            strokeWidth="6.4"
            strokeLinecap="butt"
            strokeLinejoin="miter"
            fill="none"
          >
            <path d="M 51 35 A 25 25 0 1 0 55 75 L 97 25" />
            <path d="M 65 20 L 65 89" />
            <path d="M 65 59 L 94 59" />
            <path d="M 94 42 L 94 89" />
          </g>
          {/* Inner arrowhead cutout */}
          <polygon points="104.5,15.5 85.5,20.5 101.5,34.5" fill="black" />
        </mask>
      </defs>
      <rect width="124" height="104" fill={`url(#${gradId})`} mask={`url(#${maskId})`} />
    </svg>
  );

  if (layout === "mark") {
    return <span className={cn("inline-flex items-center", className)}>{mark}</span>;
  }

  if (layout === "stacked") {
    return (
      <div className={cn("inline-flex flex-col items-center gap-2", className)}>
        {mark}
        <div className="flex flex-col items-center leading-none">
          <span className="font-display text-lg font-light tracking-[0.26em] text-foreground">
            ESTÚDIO
          </span>
          <span className="mt-1 font-display text-[0.68rem] font-normal tracking-[0.34em] text-muted-foreground">
            WEB
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {mark}
      <div className="flex flex-col leading-none">
        <span className="font-display text-sm font-normal tracking-[0.24em] text-foreground sm:text-base">
          ESTÚDIO
        </span>
        <span className="mt-1 font-display text-[0.62rem] font-normal tracking-[0.34em] text-muted-foreground">
          WEB
        </span>
      </div>
    </div>
  );
}