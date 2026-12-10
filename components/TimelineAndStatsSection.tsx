"use client";

import React, { useEffect, useRef, useState } from "react";
import { SiteContent, StatItem } from "@/lib/site-data";
import { RevealOnScroll } from "./RevealOnScroll";

interface TimelineAndStatsSectionProps {
  timeline: SiteContent["timeline"];
  stats: SiteContent["stats"];
}

function AnimatedCounter({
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
    const duration = 1400;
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

export function TimelineAndStatsSection({
  timeline,
  stats,
}: TimelineAndStatsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Auto-advance every 2 seconds across Insight -> Strategy -> Activate -> Deliver
  useEffect(() => {
    if (timeline.entries.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % timeline.entries.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [timeline.entries.length]);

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

  const currentEntry = timeline.entries[activeIndex] ?? timeline.entries[0];

  return (
    <section
      id="ventures"
      className="relative bg-[#182b60] text-white overflow-hidden scroll-mt-16"
    >
      {/* Matching Hero Royal Blue (#243f8a) Gradient & Ambient Glows */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(114deg, rgba(20, 36, 84, 0.92) 0%, rgba(36, 63, 138, 0.84) 52%, rgba(22, 39, 88, 0.92) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(141, 165, 214, 0.38) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-10 -left-32 w-[500px] h-[500px] rounded-full opacity-22 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(182, 93, 50, 0.45) 0%, transparent 70%)",
        }}
      />

      {/* Part 1: Our Path to Success — The KMUI Engine */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-16 md:pb-24">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#8DA5D6]">
              <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
              <span>{timeline.badge}</span>
            </div>
            <h2 className="mt-4 text-[2.25rem] md:text-[3rem] font-semibold tracking-[-0.03em] text-white">
              {timeline.heading}
            </h2>
          </div>
        </RevealOnScroll>

        {/* Active Stage Spotlight + 4-Step Auto-Advancing Engine */}
        <div className="mt-12 md:mt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pb-6">
            {/* Active Stage Display */}
            <div className="lg:col-span-5">
              <div
                key={currentEntry.headline}
                className="animate-fade-up"
              >
                <span className="inline-block text-[12px] font-semibold tracking-[0.2em] uppercase text-[#e3936b] mb-2">
                  Phase {currentEntry.step}
                </span>
                <div className="text-[3.25rem] sm:text-[4.25rem] md:text-[5rem] font-semibold leading-none tracking-[-0.035em] text-white">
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
                        ? "text-white font-semibold"
                        : "text-[#8DA5D6]/65 hover:text-white"
                    }`}
                  >
                    <span className="text-[14px] md:text-[15.5px] tracking-tight">
                      <span className="text-[11.5px] font-semibold text-[#e3936b] mr-1.5">
                        {entry.step}
                      </span>
                      {entry.headline}
                    </span>
                    <span
                      className={`w-[2px] transition-all duration-300 ${
                        isCurrent
                          ? "h-4 bg-[#b65d32]"
                          : "h-2.5 bg-[#8DA5D6]/30 group-hover:bg-[#8DA5D6]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Engine Progress Track */}
          <div className="relative h-[1px] w-full bg-white/15">
            <div
              className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#8DA5D6] via-white to-[#b65d32] transition-all duration-500 ease-out"
              style={{
                width: `${((activeIndex + 1) / timeline.entries.length) * 100}%`,
              }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#b65d32] ring-2 ring-white/85 shadow-[0_0_16px_4px_rgba(182,93,50,0.65)] transition-all duration-500 ease-out"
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
                      ? "bg-white/[0.12] border-[#b65d32]/80 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)] -translate-y-1"
                      : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[12px] font-semibold tracking-[0.16em] uppercase ${
                        isCurrent ? "text-[#e3936b]" : "text-[#8DA5D6]"
                      }`}
                    >
                      {entry.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#b65d32] scale-125 shadow-[0_0_10px_#b65d32]"
                          : "bg-white/25"
                      }`}
                    />
                  </div>
                  <h3 className="mt-3 text-[1.25rem] font-semibold text-white tracking-tight">
                    {entry.headline}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-white/85 font-normal">
                    {entry.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part 2: Statistics — KMUI In Numbers */}
      <div
        id="investors"
        ref={statsRef}
        className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-20 md:pb-28 scroll-mt-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <RevealOnScroll className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#8DA5D6]">
              <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
              <span>{stats.badge}</span>
            </div>
            <h2 className="mt-5 text-[2.25rem] md:text-[2.85rem] font-medium tracking-[-0.03em] text-white">
              {stats.heading}
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-7 space-y-5">
            <p className="text-[15px] leading-[1.75] text-white/85">
              {stats.p1}
            </p>
            <p className="text-[15px] leading-[1.75] text-[#8DA5D6]">
              {stats.p2}
            </p>
          </RevealOnScroll>
        </div>

        {/* Hairline Divider & 4-Column KPI Grid */}
        <div className="mt-16 pt-12 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {stats.items.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 70}>
              <div className="group border-t-2 border-[#8DA5D6]/25 hover:border-[#b65d32] pt-4 transition-colors">
                <div className="text-[2.5rem] sm:text-[3rem] xl:text-[3.5rem] font-semibold tracking-[-0.03em] text-white leading-none">
                  <AnimatedCounter item={item} shouldAnimate={statsVisible} />
                </div>
                <p className="mt-3.5 text-[14px] font-medium text-[#8DA5D6] leading-snug">
                  {item.label}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
