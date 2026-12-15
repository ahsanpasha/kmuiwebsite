"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SiteContent } from "@/lib/site-data";
import { ArrowUpRightIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface PortfolioSectionProps {
  content: SiteContent["portfolio"];
  onExploreCases: () => void;
}

export function PortfolioSection({
  content,
  onExploreCases,
}: PortfolioSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="portfolio"
      className="relative bg-white py-20 md:py-28 overflow-hidden scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Clean Editorial Header */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
                <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
                <span>{content.badge}</span>
              </div>

              <h2 className="mt-4 text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#1E2433]">
                {content.headingPart1}
              </h2>
              <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#1E2433]/70 font-normal">
                {content.headingPart2}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onExploreCases}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#243f8a] hover:bg-[#b65d32] text-white text-[13.5px] font-semibold shadow-[0_14px_28px_-10px_rgba(36,63,138,0.45)] transition-all duration-300 hover:-translate-y-0.5 group cursor-pointer"
              >
                <span>{content.cta}</span>
                <ArrowUpRightIcon className="w-4 h-4 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Kinetic Expanding Panoramic Blades (Starts Closed, Expands on Hover) */}
        <RevealOnScroll delayMs={80}>
          <div
            onMouseLeave={() => setActiveIndex(null)}
            className="relative flex flex-col lg:flex-row lg:h-[520px] w-full rounded-[28px] overflow-hidden bg-[#142352] shadow-[0_32px_72px_-24px_rgba(24,43,96,0.45)] divide-y lg:divide-y-0 lg:divide-x divide-white/15"
          >
            {content.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() =>
                    setActiveIndex((prev) => (prev === idx ? null : idx))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex((prev) => (prev === idx ? null : idx));
                    }
                  }}
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className={`relative overflow-hidden cursor-pointer outline-none transition-all duration-700 ${
                    isActive
                      ? "lg:flex-[2.4] min-h-[290px] lg:min-h-0"
                      : activeIndex === null
                      ? "lg:flex-1 min-h-[120px] lg:min-h-0"
                      : "lg:flex-[0.85] min-h-[108px] lg:min-h-0"
                  }`}
                >
                  {/* High-Res Architectural & Business Photography */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className={`object-cover object-center transition-all duration-700 ease-out ${
                      isActive
                        ? "scale-100 opacity-75"
                        : "scale-105 opacity-50 grayscale-[15%]"
                    }`}
                  />

                  {/* Lighter Royal Blue Atmospheric Gradient so Underlying Photos Shine Through */}
                  <div
                    className="absolute inset-0 transition-all duration-500"
                    style={{
                      background: isActive
                        ? "linear-gradient(180deg, rgba(20, 36, 84, 0.20) 0%, rgba(24, 43, 96, 0.50) 48%, rgba(13, 24, 58, 0.90) 100%)"
                        : "linear-gradient(180deg, rgba(20, 36, 84, 0.38) 0%, rgba(16, 28, 66, 0.82) 100%)",
                    }}
                  />

                  {/* Warm Gold Rust Active Bottom Beam */}
                  <div
                    className={`absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#b65d32] via-[#e3936b] to-transparent transition-all duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Blade Content */}
                  <div className="relative z-10 h-full p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
                    {/* Top Row: Index Number & Sector Tag */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[13px] font-semibold tracking-[0.2em] tabular-nums transition-colors duration-300 ${
                          isActive ? "text-[#f4b08e]" : "text-[#8DA5D6]/80"
                        }`}
                      >
                        {num}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wider uppercase text-[#dce8ff] transition-all duration-500 ${
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-1 pointer-events-none"
                        }`}
                      >
                        {item.sectorTag}
                      </span>
                    </div>

                    {/* Bottom Content Area */}
                    <div className="mt-auto">
                      <h3
                        className={`font-semibold tracking-tight text-white transition-all duration-500 ${
                          isActive
                            ? "text-[1.65rem] sm:text-[1.95rem] lg:text-[2.15rem] leading-[1.12]"
                            : "text-[1.15rem] sm:text-[1.25rem] lg:text-[1.35rem] leading-[1.25] text-white/85"
                        }`}
                      >
                        {item.title}
                      </h3>

                      {/* Smoothly Expanding Exact Hover Description */}
                      <div
                        className={`grid transition-all duration-500 ease-out ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100 mt-4"
                            : "grid-rows-[0fr] opacity-0 mt-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/90 max-w-md">
                            {item.description}
                          </p>
                          <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                            <span className="text-[12.5px] font-semibold text-[#f4b08e]">
                              {item.keyMetric}
                            </span>
                            <span className="w-8 h-8 rounded-full bg-[#b65d32] text-white flex items-center justify-center shadow-md">
                              <ArrowUpRightIcon className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
