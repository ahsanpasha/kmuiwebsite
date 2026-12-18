"use client";

import React, { useEffect, useRef, useState } from "react";
import { SiteContent, StatItem } from "@/lib/site-data";
import { ArrowUpRightIcon, MissionTargetIcon, VisionEyeIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface AboutSectionProps {
  content: SiteContent["about"];
  stats: StatItem[];
  onDiscoverMore: () => void;
}

function AboutStatCounter({
  item,
  shouldAnimate,
}: {
  item: StatItem;
  shouldAnimate: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    let frameId = 0;
    const duration = 1300;
    const startTime = performance.now();
    const startVal = Math.floor(item.value * 0.25);

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (item.value - startVal) * eased);
      setDisplayValue(current);
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, item.value]);

  const formatted = item.formatComma
    ? displayValue.toLocaleString("en-US")
    : displayValue.toString();

  return (
    <span className="tabular-nums">
      {item.prefix ?? ""}
      {formatted}
      {item.suffix ?? ""}
    </span>
  );
}

export function AboutSection({
  content,
  stats,
  onDiscoverMore,
}: AboutSectionProps) {
  const standForRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [linesVisible, setLinesVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
    <section id="about" className="relative bg-white overflow-hidden scroll-mt-16">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-16 md:pb-24">
        {/* Two-column editorial split — Top Badge & Heading Aligned, Core Values at Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <RevealOnScroll className="lg:col-span-5 h-full flex flex-col justify-between gap-10">
            <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
              <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
              <span>{content.badge}</span>
            </div>

            <div className="max-w-xs border-l-2 border-[#b65d32] pl-5 py-1">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#243f8a]">
                {content.coreValuesLabel}
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#1E2433]/80">
                {content.coreValuesText}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={90} className="lg:col-span-7">
            <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.12] text-[#1E2433]">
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

        {/* Key Figures Replacing the Image Below About KMUI */}
        <div
          ref={statsRef}
          className="mt-14 md:mt-16 pt-4 max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0 text-center"
        >
          {stats.map((item, idx) => (
            <RevealOnScroll
              key={item.id}
              delayMs={idx * 70}
              className={`px-4 sm:px-6 lg:px-8 ${
                idx < 3
                  ? idx % 2 === 0
                    ? "border-r border-[#CCCCCC]/80"
                    : "lg:border-r lg:border-[#CCCCCC]/80"
                  : ""
              }`}
            >
              <div className="group flex flex-col items-center py-2">
                <div className="text-[2.65rem] sm:text-[3.15rem] md:text-[3.6rem] font-semibold tracking-[-0.03em] leading-none text-[#243f8a]">
                  <AboutStatCounter item={item} shouldAnimate={statsVisible} />
                </div>
                <p className="mt-3 text-[14px] sm:text-[15px] font-medium text-[#1E2433]/75">
                  {item.label}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* What We Stand For (Vision & Mission) — Light Grey Background */}
      <div
        ref={standForRef}
        className="relative w-full bg-[#F5F6F8] text-[#1E2433] pt-16 md:pt-20 pb-20 md:pb-28 overflow-hidden"
      >
        {/* Animated 3 Architectural Lines Entering Directly from Right Edge of Screen */}
        <svg
          viewBox="0 0 560 250"
          fill="none"
          className="hidden md:block pointer-events-none absolute right-0 top-10 w-[38vw] min-w-[360px] max-w-[620px] aspect-[560/250] z-[1]"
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
              <div className="h-full p-6 rounded-2xl border border-[#CCCCCC]/65 bg-white hover:border-[#8DA5D6] shadow-[0_14px_36px_-24px_rgba(30,36,51,0.18)] transition-all">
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
              <div className="h-full p-6 rounded-2xl border border-[#CCCCCC]/65 bg-white hover:border-[#b65d32]/60 shadow-[0_14px_36px_-24px_rgba(30,36,51,0.18)] transition-all">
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
