"use client";

import React, { useEffect, useState } from "react";
import { SiteContent } from "@/lib/site-data";
import { RevealOnScroll } from "./RevealOnScroll";

interface TimelineAndStatsSectionProps {
  timeline: SiteContent["timeline"];
}

export function TimelineAndStatsSection({
  timeline,
}: TimelineAndStatsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-advance every 2 seconds across Insight -> Strategy -> Activate -> Deliver
  useEffect(() => {
    if (timeline.entries.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % timeline.entries.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [timeline.entries.length]);

  const currentEntry = timeline.entries[activeIndex] ?? timeline.entries[0];

  return (
    <section
      id="ventures"
      className="relative bg-[#F5F6F8] text-[#1E2433] overflow-hidden scroll-mt-16"
    >
      {/* Subtle Light Ambient Accents */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[560px] h-[560px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(141, 165, 214, 0.35) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 w-[460px] h-[460px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(182, 93, 50, 0.32) 0%, transparent 70%)",
        }}
      />

      {/* Our Path to Success — The KMUI Engine */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
              <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
              <span>{timeline.badge}</span>
            </div>
            <h2 className="mt-4 text-[2.25rem] md:text-[3rem] font-semibold tracking-[-0.03em] text-[#1E2433]">
              {timeline.heading}
            </h2>
          </div>
        </RevealOnScroll>

        {/* Active Stage Spotlight + 4-Step Auto-Advancing Engine */}
        <div className="mt-12 md:mt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pb-6">
            {/* Active Stage Display */}
            <div className="lg:col-span-5">
              <div key={currentEntry.headline} className="animate-fade-up">
                <span className="inline-block text-[12px] font-semibold tracking-[0.2em] uppercase text-[#b65d32] mb-2">
                  Phase {currentEntry.step}
                </span>
                <div className="text-[3.25rem] sm:text-[4.25rem] md:text-[5rem] font-semibold leading-none tracking-[-0.035em] text-[#243f8a]">
                  {currentEntry.headline}
                </div>
              </div>
            </div>

            {/* Interactive Step Ticks */}
            <div className="lg:col-span-7 flex items-end justify-between gap-4 overflow-x-auto pb-1">
              {timeline.entries.map((entry, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={entry.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex flex-col items-center gap-3 px-2 py-1 transition-all cursor-pointer shrink-0 ${
                      isCurrent
                        ? "text-[#1E2433] font-semibold"
                        : "text-[#1E2433]/50 hover:text-[#243f8a]"
                    }`}
                  >
                    <span className="text-[14px] md:text-[15.5px] tracking-tight">
                      <span className="text-[11.5px] font-semibold text-[#b65d32] mr-1.5">
                        {entry.step}
                      </span>
                      {entry.headline}
                    </span>
                    <span
                      className={`w-[2px] transition-all duration-300 ${
                        isCurrent
                          ? "h-4 bg-[#b65d32]"
                          : "h-2.5 bg-[#CCCCCC] group-hover:bg-[#8DA5D6]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Engine Progress Track */}
          <div className="relative h-[1px] w-full bg-[#CCCCCC]/75">
            <div
              className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#243f8a] via-[#8DA5D6] to-[#b65d32] transition-all duration-500 ease-out"
              style={{
                width: `${((activeIndex + 1) / timeline.entries.length) * 100}%`,
              }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#b65d32] ring-2 ring-white shadow-[0_0_14px_3px_rgba(182,93,50,0.45)] transition-all duration-500 ease-out"
              style={{
                left: `calc(${
                  ((activeIndex + 0.5) / timeline.entries.length) * 100
                }% - 6px)`,
              }}
            />
          </div>

          {/* Active Description + 4-Card Visual Engine Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {timeline.entries.map((entry, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={entry.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${
                    isCurrent
                      ? "bg-white border-[#b65d32] shadow-[0_22px_48px_-20px_rgba(36,63,138,0.22)] -translate-y-1"
                      : "bg-white/70 border-[#CCCCCC]/70 hover:bg-white hover:border-[#8DA5D6] opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[12px] font-semibold tracking-[0.16em] uppercase ${
                        isCurrent ? "text-[#b65d32]" : "text-[#243f8a]/75"
                      }`}
                    >
                      {entry.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#b65d32] scale-125 shadow-[0_0_10px_rgba(182,93,50,0.65)]"
                          : "bg-[#CCCCCC]"
                      }`}
                    />
                  </div>
                  <h3
                    className={`mt-3 text-[1.25rem] font-semibold tracking-tight transition-colors ${
                      isCurrent ? "text-[#243f8a]" : "text-[#1E2433]"
                    }`}
                  >
                    {entry.headline}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#1E2433]/75 font-normal">
                    {entry.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
