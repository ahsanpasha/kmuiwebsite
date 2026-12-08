"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PortfolioItem, SiteContent } from "@/lib/site-data";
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
  const [activeId, setActiveId] = useState<string | null>(null);

  // Column distribution matching the staggered 3-column bento layout in the video:
  // Col 1: Retail (0), Hospitality (3)
  // Col 2 (offset down): Real Estate (1), Financial Services (4)
  // Col 3: Logistics (2), Education (5)
  const columns: [PortfolioItem[], PortfolioItem[], PortfolioItem[]] = [
    [content.items[0], content.items[3]],
    [content.items[1], content.items[4]],
    [content.items[2], content.items[5]],
  ];

  return (
    <section
      id="portfolio"
      className="relative bg-white py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Centered Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#334155]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A1629]" />
            <span>{content.badge}</span>
          </div>

          <h2 className="mt-6 text-[2.1rem] sm:text-[2.75rem] md:text-[3.35rem] font-normal tracking-[-0.03em] leading-[1.15]">
            <span className="block text-[#031A4D]">{content.headingPart1}</span>
            <span className="block bg-gradient-to-r from-[#2D5089] via-[#5172A6] to-[#6E89B4] bg-clip-text text-transparent">
              {content.headingPart2}
            </span>
          </h2>

          <div className="mt-8">
            <button
              type="button"
              onClick={onExploreCases}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#031A4D] hover:bg-[#072B73] text-white text-[13.5px] font-medium shadow-[0_12px_26px_-10px_rgba(3,26,77,0.55)] transition-all duration-200 hover:-translate-y-0.5 group cursor-pointer"
            >
              <span>{content.cta}</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </RevealOnScroll>

        {/* Staggered 3-Column Bento Portfolio Grid */}
        <div className="mt-14 md:mt-18 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 items-start">
          {columns.map((colItems, colIdx) => (
            <div
              key={colIdx}
              className={`flex flex-col gap-6 md:gap-7 ${
                colIdx === 1 ? "md:mt-20" : ""
              }`}
            >
              {colItems.map((item, rowIdx) => {
                const isActive = activeId === item.id;
                return (
                  <RevealOnScroll
                    key={item.id}
                    delayMs={(colIdx * 2 + rowIdx) * 70}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isActive}
                      onClick={() =>
                        setActiveId((prev) => (prev === item.id ? null : item.id))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId((prev) =>
                            prev === item.id ? null : item.id
                          );
                        }
                      }}
                      className="group relative h-[320px] sm:h-[360px] rounded-2xl overflow-hidden bg-[#17366E] shadow-[0_18px_45px_-25px_rgba(3,26,77,0.35)] cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#031A4D]"
                    >
                      {/* Background Photo / Sector Artwork */}
                      <Image
                        src={item.image}
                        alt={item.title.replace("\n", " ")}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Subtle Top Scrim for Card Title Legibility */}
                      <div
                        className={`absolute inset-0 transition-opacity duration-400 ${
                          isActive
                            ? "opacity-0"
                            : "bg-gradient-to-b from-[#061A40]/65 via-[#061A40]/15 to-transparent group-hover:opacity-0"
                        }`}
                      />

                      {/* Rich Navy Case Study Hover / Active Overlay (matches video 00:13) */}
                      <div
                        className={`absolute inset-0 bg-[#1B3A70]/95 p-7 flex flex-col justify-between transition-all duration-400 ease-out ${
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-white text-[21px] font-medium leading-snug whitespace-pre-line">
                              {item.title}
                            </h3>
                            <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-full bg-white/12 text-[11px] font-medium text-blue-100">
                              {item.sectorTag}
                            </span>
                          </div>
                          <p className="mt-4 text-[13.5px] leading-[1.65] text-white/88">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/15 flex items-center justify-between text-[12px] text-blue-100/90">
                          <span className="font-medium">{item.keyMetric}</span>
                          <ArrowUpRightIcon className="w-4 h-4 text-white/80" />
                        </div>
                      </div>

                      {/* Default Resting Title */}
                      <div
                        className={`relative z-10 p-7 transition-opacity duration-300 ${
                          isActive
                            ? "opacity-0"
                            : "opacity-100 group-hover:opacity-0"
                        }`}
                      >
                        <h3 className="text-white text-[21px] md:text-[22px] font-medium leading-snug whitespace-pre-line drop-shadow-sm">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
