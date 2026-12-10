"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PortfolioItem, SiteContent } from "@/lib/site-data";
import {
  ArrowUpRightIcon,
  ConsultancyIcon,
  GlobeIcon,
  HandshakeIcon,
  RestaurantIcon,
  ShoppingCartIcon,
  TrendingUpIcon,
} from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface PortfolioSectionProps {
  content: SiteContent["portfolio"];
  onExploreCases: () => void;
}

function PillarIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "global-ecommerce":
      return <ShoppingCartIcon className={className} />;
    case "brand-partnerships":
      return <HandshakeIcon className={className} />;
    case "consultancy-services":
      return <ConsultancyIcon className={className} />;
    case "investment-management":
      return <TrendingUpIcon className={className} />;
    case "restaurant-franchise":
      return <RestaurantIcon className={className} />;
    default:
      return <GlobeIcon className={className} />;
  }
}

export function PortfolioSection({
  content,
  onExploreCases,
}: PortfolioSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const columns: [PortfolioItem[], PortfolioItem[], PortfolioItem[]] = [
    [content.items[0], content.items[3]],
    [content.items[1], content.items[4]],
    [content.items[2], content.items[5]],
  ];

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

        {/* Staggered 3-Column Bento Pillars Grid */}
        <div className="mt-14 md:mt-18 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 items-start">
          {columns.map((colItems, colIdx) => (
            <div
              key={colIdx}
              className={`flex flex-col gap-6 md:gap-7 ${
                colIdx === 1 ? "md:mt-16" : ""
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
                      className="group relative h-[320px] sm:h-[360px] rounded-2xl overflow-hidden bg-[#1E2433] border border-[#CCCCCC]/45 shadow-[0_22px_48px_-26px_rgba(30,36,51,0.45)] cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#243f8a]"
                    >
                      {/* Background Photo / Sector Artwork */}
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Dark Architectural Scrim for Clean Resting Readability */}
                      <div
                        className={`absolute inset-0 transition-opacity duration-400 ${
                          isActive
                            ? "opacity-0"
                            : "bg-gradient-to-b from-[#17244a]/88 via-[#1E2433]/65 to-[#1E2433]/90 group-hover:opacity-0"
                        }`}
                      />

                      {/* Rich Royal Blue Hover / Active Overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-[#243f8a]/96 via-[#192c66]/96 to-[#132048]/98 p-7 flex flex-col justify-between transition-all duration-400 ease-out ${
                          isActive
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2.5">
                              <span className="w-9 h-9 rounded-lg bg-[#b65d32]/25 border border-[#b65d32]/55 flex items-center justify-center text-[#f4b08e]">
                                <PillarIcon id={item.id} className="w-4.5 h-4.5" />
                              </span>
                              <h3 className="text-white text-[19px] font-semibold leading-snug">
                                {item.title}
                              </h3>
                            </div>
                          </div>

                          <div className="mt-5 space-y-3 text-[14px] leading-[1.68] font-normal">
                            <p className="text-white/95">{item.summary}</p>
                            {item.description &&
                              item.description !== item.summary && (
                                <p className="text-[#dce8ff]/90">
                                  {item.description}
                                </p>
                              )}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-[#8DA5D6]/25 flex items-center justify-between text-[12px] text-[#8DA5D6]">
                          <span className="font-semibold text-white">{item.keyMetric}</span>
                          <ArrowUpRightIcon className="w-4 h-4 text-[#b65d32]" />
                        </div>
                      </div>

                      {/* Default Resting Title */}
                      <div
                        className={`relative z-10 h-full p-7 flex flex-col justify-between transition-opacity duration-300 ${
                          isActive
                            ? "opacity-0"
                            : "opacity-100 group-hover:opacity-0"
                        }`}
                      >
                        <div className="inline-flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-[#f4b08e]">
                            <PillarIcon id={item.id} className="w-4.5 h-4.5" />
                          </span>
                          <h3 className="text-white text-[20px] md:text-[21px] font-semibold leading-snug drop-shadow-sm">
                            {item.title}
                          </h3>
                        </div>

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
          ))}
        </div>
      </div>
    </section>
  );
}
