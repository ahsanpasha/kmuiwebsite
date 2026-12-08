"use client";

import React from "react";
import Image from "next/image";
import { SiteContent } from "@/lib/site-data";
import { ArrowUpRightIcon } from "./Icons";

interface HeroSectionProps {
  content: SiteContent["hero"];
  onBecomePartner: () => void;
}

export function HeroSection({ content, onBecomePartner }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[86vh] md:min-h-[92vh] w-full flex items-center overflow-hidden bg-[#1E2433]"
    >
      {/* Background Architectural Skyline with Subtle Entrance Scale */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/Images/hero-skyline.jpg"
          alt="Modern corporate glass skyscrapers"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center animate-hero-zoom"
        />
        {/* Atmospheric Multi-stop Overlay in Charcoal & Royal Blue */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(30, 36, 51, 0.90) 0%, rgba(36, 63, 138, 0.72) 48%, rgba(30, 36, 51, 0.42) 100%)",
          }}
        />
        {/* Subtle Gold Rust & Soft Steel Blue Ambient Sheen */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 14% 78%, rgba(182, 93, 50, 0.22) 0%, transparent 45%), radial-gradient(circle at 82% 22%, rgba(141, 165, 214, 0.16) 0%, transparent 48%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              "linear-gradient(to top, rgba(30, 36, 51, 0.65), transparent)",
          }}
        />
      </div>

      {/* Hero Typography & CTA */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-10 pt-28 pb-20 md:pt-36 md:pb-24">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3 animate-fade-up">
            <span className="h-[2px] w-10 bg-[#b65d32]" />
            <span className="text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#8DA5D6]">
              Uzbekistan • Oman
            </span>
          </div>

          <h1 className="text-white font-medium tracking-[-0.03em] leading-[1.06] text-[2.75rem] sm:text-[3.75rem] md:text-[4.65rem] lg:text-[5.25rem] animate-fade-up">
            <span className="block">{content.titleLine1}</span>
            <span className="block text-[#8DA5D6]">{content.titleLine2}</span>
          </h1>

          <p
            className="mt-7 max-w-[560px] text-[#CCCCCC] text-[15px] md:text-[17px] leading-[1.65] font-normal animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            {content.subtitle}
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: "220ms" }}
          >
            <button
              type="button"
              onClick={onBecomePartner}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#b65d32] hover:bg-[#9f4f28] text-white text-[14px] font-semibold tracking-wide border border-white/15 shadow-[0_16px_34px_-10px_rgba(182,93,50,0.65)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{content.cta}</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
