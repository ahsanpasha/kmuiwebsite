"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SiteContent } from "@/lib/site-data";
import { ArrowUpRightIcon, MissionTargetIcon, VisionEyeIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface AboutSectionProps {
  content: SiteContent["about"];
  onDiscoverMore: () => void;
}

export function AboutSection({ content, onDiscoverMore }: AboutSectionProps) {
  const standForRef = useRef<HTMLDivElement>(null);
  const [linesVisible, setLinesVisible] = useState(false);

  useEffect(() => {
    const el = standForRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLinesVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative bg-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-16 md:pb-24">
        {/* Top Eyebrow */}
        <RevealOnScroll>
          <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
            <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
            <span>{content.badge}</span>
          </div>
        </RevealOnScroll>

        {/* Two-column editorial split */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <RevealOnScroll className="lg:col-span-5 order-2 lg:order-1">
            <div className="max-w-xs border-l-2 border-[#b65d32] pl-5 py-1">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#243f8a]">
                {content.coreValuesLabel}
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#1E2433]/80">
                {content.coreValuesText}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={90} className="lg:col-span-7 order-1 lg:order-2">
            <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.16] text-[#1E2433]">
              {content.heading}
            </h2>
            <p className="mt-6 text-[15px] md:text-[16px] leading-[1.75] text-[#1E2433]/72 max-w-2xl">
              {content.description}
            </p>
            <button
              type="button"
              onClick={onDiscoverMore}
              className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-[#243f8a] hover:text-[#b65d32] transition-colors group cursor-pointer"
            >
              <span>{content.discoverCta}</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </RevealOnScroll>
        </div>

        {/* Wide Architectural Upward Photograph */}
        <RevealOnScroll delayMs={140} className="mt-14 md:mt-16">
          <div className="relative w-full h-[280px] sm:h-[380px] md:h-[480px] rounded-2xl overflow-hidden bg-[#1E2433] border border-[#CCCCCC]/60 shadow-[0_28px_64px_-28px_rgba(30,36,51,0.35)] group">
            <Image
              src="/Images/about-towers.jpg"
              alt="Upward architectural perspective of modern corporate skyscrapers"
              fill
              sizes="(max-width: 1320px) 100vw, 1320px"
              className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E2433]/25 via-transparent to-transparent" />
          </div>
        </RevealOnScroll>
      </div>

      {/* What We Stand For (Vision & Mission) + Animated 3 U-Turn Lines */}
      <div
        ref={standForRef}
        className="relative w-full pt-8 md:pt-12 pb-20 md:pb-28"
      >
        {/* Animated 3 Architectural Lines Entering Directly from Right Edge of Screen */}
        <svg
          viewBox="0 0 560 250"
          fill="none"
          className="hidden md:block pointer-events-none absolute right-0 top-4 w-[38vw] min-w-[360px] max-w-[620px] aspect-[560/250]"
          aria-hidden="true"
        >
          <path
            d="M 560 26 H 150 C 75 26 40 68 40 125 C 40 182 75 224 150 224 H 560"
            pathLength={1}
            stroke="#243f8a"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.72"
            className={linesVisible ? "animate-u-turn" : "opacity-0"}
            style={{ animationDelay: "0ms" }}
          />
          <path
            d="M 560 56 H 168 C 110 56 80 86 80 125 C 80 164 110 194 168 194 H 560"
            pathLength={1}
            stroke="#8DA5D6"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.85"
            className={linesVisible ? "animate-u-turn" : "opacity-0"}
            style={{ animationDelay: "200ms" }}
          />
          <path
            d="M 560 86 H 186 C 144 86 120 103 120 125 C 120 147 144 164 186 164 H 560"
            pathLength={1}
            stroke="#b65d32"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.75"
            className={linesVisible ? "animate-u-turn" : "opacity-0"}
            style={{ animationDelay: "400ms" }}
          />
        </svg>

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
          <RevealOnScroll>
            <h3 className="text-[2rem] md:text-[2.5rem] font-medium tracking-[-0.025em] text-[#1E2433]">
              {content.standForHeading}
            </h3>
          </RevealOnScroll>

          <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            <RevealOnScroll delayMs={80} className="lg:col-span-4">
              <div className="h-full p-6 rounded-2xl border border-[#CCCCCC]/65 bg-[#F8F9FC] hover:border-[#8DA5D6] transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#243f8a]/10 border border-[#8DA5D6]/40 flex items-center justify-center text-[#243f8a]">
                    <VisionEyeIcon className="w-5 h-5" />
                  </div>
                  <h4 className="text-[19px] font-semibold text-[#1E2433]">
                    {content.visionTitle}
                  </h4>
                </div>
                <p className="mt-5 text-[14.5px] leading-[1.7] text-[#1E2433]/75">
                  {content.visionText}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={150} className="lg:col-span-4">
              <div className="h-full p-6 rounded-2xl border border-[#CCCCCC]/65 bg-[#F8F9FC] hover:border-[#b65d32]/60 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#b65d32]/10 border border-[#b65d32]/30 flex items-center justify-center text-[#b65d32]">
                    <MissionTargetIcon className="w-5 h-5" />
                  </div>
                  <h4 className="text-[19px] font-semibold text-[#1E2433]">
                    {content.missionTitle}
                  </h4>
                </div>
                <p className="mt-5 text-[14.5px] leading-[1.7] text-[#1E2433]/75">
                  {content.missionText}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
