"use client";

import React, { useEffect, useRef, useState } from "react";
import { SiteContent, StatItem } from "@/lib/site-data";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";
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
      // Cubic ease-out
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
  // Default to index 2 (2014) to mirror the showcase video's opening timeline state
  const defaultIndex = Math.min(2, timeline.entries.length - 1);
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement | null>(null);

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

  const currentEntry = timeline.entries[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev > 0 ? prev - 1 : timeline.entries.length - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev < timeline.entries.length - 1 ? prev + 1 : 0
    );
  };

  // Visible upcoming year window on the right track (like 2015, 2016, 2017, 2018 in video)
  const visibleTrackEntries = timeline.entries.slice(
    Math.max(0, activeIndex),
    Math.min(timeline.entries.length, activeIndex + 5)
  );

  return (
    <section className="relative bg-[#021542] text-white overflow-hidden">
      {/* Subtle Top Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[680px] h-[680px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.35) 0%, transparent 70%)",
        }}
      />

      {/* Part 1: UzOman Timeline */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-16 md:pb-24">
        <RevealOnScroll>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[2rem] md:text-[2.5rem] font-normal tracking-[-0.025em] text-white">
              {timeline.heading}
            </h2>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous year"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all cursor-pointer"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next year"
                className="w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-all cursor-pointer"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Timeline Track & Giant Year Display */}
        <div className="mt-12 md:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pb-6">
            {/* Active Giant Year */}
            <div className="lg:col-span-4">
              <div
                key={currentEntry.year}
                className="text-[4.5rem] sm:text-[5.5rem] md:text-[6.5rem] font-light leading-none tracking-[-0.04em] text-white animate-fade-up"
              >
                {currentEntry.year}
              </div>
            </div>

            {/* Interactive Upcoming Year Ticks */}
            <div className="lg:col-span-8 flex items-end justify-between gap-4 overflow-x-auto pb-1">
              {timeline.entries.map((entry, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={entry.year}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex flex-col items-center gap-3 px-2 py-1 transition-all cursor-pointer shrink-0 ${
                      isCurrent
                        ? "text-white font-medium"
                        : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    <span className="text-[14px] md:text-[15px] tabular-nums">
                      {entry.year}
                    </span>
                    <span
                      className={`w-[2px] transition-all duration-300 ${
                        isCurrent
                          ? "h-4 bg-white"
                          : "h-2.5 bg-white/25 group-hover:bg-white/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Timeline Rule with Active Glowing Node */}
          <div className="relative h-[1px] w-full bg-white/18">
            <div
              className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-blue-400 to-white transition-all duration-500 ease-out"
              style={{
                width: `${((activeIndex + 1) / timeline.entries.length) * 100}%`,
              }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_3px_rgba(255,255,255,0.65)] transition-all duration-500 ease-out"
              style={{
                left: `calc(${
                  ((activeIndex + 0.5) / timeline.entries.length) * 100
                }% - 5px)`,
              }}
            />
          </div>

          {/* Active Milestone Details */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-start justify-between gap-6 min-h-[76px]">
            <div key={currentEntry.year} className="max-w-lg animate-fade-up">
              <p className="text-[15px] md:text-[16px] text-white/90 leading-relaxed">
                {currentEntry.summary}
              </p>
              <p className="mt-2 text-[14px] text-white/65">
                {timeline.investmentsLabel}:{" "}
                <span className="text-white font-semibold">
                  {currentEntry.investments}
                </span>
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 text-[12px] text-white/45">
              {visibleTrackEntries.map((e) => (
                <span
                  key={e.year}
                  className={`px-2 py-0.5 rounded ${
                    e.year === currentEntry.year
                      ? "bg-white/15 text-white"
                      : "bg-transparent"
                  }`}
                >
                  {e.year}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Statistics — UzOman In Numbers */}
      <div
        ref={statsRef}
        className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-20 md:pb-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <RevealOnScroll className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[13px] font-medium text-white/75">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span>{stats.badge}</span>
            </div>
            <h2 className="mt-5 text-[2.25rem] md:text-[2.85rem] font-normal tracking-[-0.03em] text-white">
              {stats.heading}
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100} className="lg:col-span-7 space-y-5">
            <p className="text-[15px] leading-[1.7] text-white/82">
              {stats.p1}
            </p>
            <p className="text-[15px] leading-[1.7] text-white/75">
              {stats.p2}
            </p>
          </RevealOnScroll>
        </div>

        {/* Hairline Divider & 5-Column KPI Grid */}
        <div className="mt-16 pt-12 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {stats.items.map((item, idx) => (
            <RevealOnScroll key={item.id} delayMs={idx * 70}>
              <div>
                <div className="text-[2.25rem] sm:text-[2.75rem] xl:text-[3.1rem] font-light tracking-[-0.03em] text-white leading-none">
                  <AnimatedCounter item={item} shouldAnimate={statsVisible} />
                </div>
                <p className="mt-3.5 text-[13px] text-white/68 leading-snug">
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
