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
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section
      id="portfolio"
      className="relative bg-white py-16 md:py-24 overflow-hidden scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Centered Header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
            <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
            <span>{content.badge}</span>
          </div>

          <h2 className="mt-5 text-[2.2rem] sm:text-[2.9rem] md:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.12] text-[#1E2433]">
            {content.headingPart1}
          </h2>
          <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#1E2433]/70 font-normal">
            {content.headingPart2}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onExploreCases}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#243f8a] hover:bg-[#1E2433] text-white text-[13.5px] font-semibold shadow-[0_14px_28px_-10px_rgba(36,63,138,0.5)] transition-all duration-200 hover:-translate-y-0.5 group cursor-pointer"
            >
              <span>{content.cta}</span>
              <ArrowUpRightIcon className="w-4 h-4 text-[#8DA5D6] group-hover:text-[#b65d32] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </RevealOnScroll>

        {/* 4-Column Business Pillars Grid (No Icons Below Titles) */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {content.items.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <RevealOnScroll key={item.id} delayMs={idx * 75}>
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
                  className="group relative h-[320px] sm:h-[350px] rounded-2xl overflow-hidden bg-[#1E2433] border border-[#CCCCCC]/45 shadow-[0_22px_48px_-26px_rgba(30,36,51,0.45)] cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#243f8a]"
                >
                  {/* Background Photo / Artwork */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Dark Architectural Scrim for Clean Resting Readability */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-400 ${
                      isActive
                        ? "opacity-0"
                        : "bg-gradient-to-b from-[#17244a]/85 via-[#1E2433]/60 to-[#1E2433]/88 group-hover:opacity-0"
                    }`}
                  />

                  {/* Rich Royal Blue Hover / Active Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-[#243f8a]/96 via-[#192c66]/96 to-[#132048]/98 p-6 sm:p-7 flex flex-col justify-between transition-all duration-400 ease-out ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                    }`}
                  >
                    <div>
                      <h3 className="text-white text-[19px] font-semibold leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-[14px] leading-[1.68] text-white/90 font-normal">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#8DA5D6]/25 flex items-center justify-between text-[12px] text-[#8DA5D6]">
                      <span className="font-semibold text-white">
                        {item.keyMetric}
                      </span>
                      <ArrowUpRightIcon className="w-4 h-4 text-[#b65d32]" />
                    </div>
                  </div>

                  {/* Default Resting Title */}
                  <div
                    className={`relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between transition-opacity duration-300 ${
                      isActive
                        ? "opacity-0"
                        : "opacity-100 group-hover:opacity-0"
                    }`}
                  >
                    <h3 className="text-white text-[20px] font-semibold leading-snug drop-shadow-sm">
                      {item.title}
                    </h3>

                    <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-wide text-[#8DA5D6]">
                      <span>{item.sectorTag}</span>
                      <ArrowUpRightIcon className="w-4 h-4 text-[#b65d32]" />
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
