import React from "react";

interface UzOmanLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function UzOmanLogo({
  variant = "dark",
  showSubtitle = false,
  className = "",
}: UzOmanLogoProps) {
  const strokeColor = variant === "light" ? "#FFFFFF" : "#243f8a";
  const accentColor = variant === "light" ? "#8DA5D6" : "#8DA5D6";
  const ringColor = "#b65d32";
  const textColor = variant === "light" ? "text-white" : "text-[#1E2433]";
  const subColor = variant === "light" ? "text-[#8DA5D6]" : "text-[#243f8a]";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className={showSubtitle ? "w-11 h-11" : "w-9 h-9"}
        aria-hidden="true"
      >
        {/* Interlocking geometric octagonal/hexagonal knot emblem */}
        <path
          d="M24 4L38 12V28L24 36L10 28V12L24 4Z"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M24 12L38 20V36L24 44L10 36V20L24 12Z"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="5.5" stroke={ringColor} strokeWidth="2.2" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-tight ${
            showSubtitle ? "text-2xl" : "text-xl"
          } ${textColor}`}
        >
          UzOman
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[9px] font-semibold tracking-[0.22em] uppercase ${subColor}`}
          >
            INVESTMENT COMPANY
          </span>
        )}
      </div>
    </div>
  );
}
