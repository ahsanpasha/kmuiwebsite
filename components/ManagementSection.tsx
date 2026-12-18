"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SiteContent } from "@/lib/site-data";
import { ArrowRightIcon, CloseIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface ManagementSectionProps {
  content: SiteContent["team"];
}

export function ManagementSection({ content }: ManagementSectionProps) {
  const [openBioId, setOpenBioId] = useState<string | null>(null);

  const toggleBio = (id: string) => {
    setOpenBioId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="investors"
      className="relative bg-gradient-to-b from-[#1E2433] via-[#1B2542] to-[#1E2433] text-white py-20 md:py-28 overflow-hidden border-t border-[#CCCCCC]/10 scroll-mt-16"
    >
      {/* Atmospheric Radial Royal Blue Glow Behind Portrait Grid */}
      <div
        className="pointer-events-none absolute top-1/4 right-1/4 w-[720px] h-[720px] rounded-full opacity-55 blur-3xl animate-glow"
        style={{
          background:
            "radial-gradient(circle, rgba(36, 63, 138, 0.55) 0%, rgba(30, 36, 51, 0) 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#8DA5D6]">
                <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
                <span>{content.badge}</span>
              </div>
              <h2 className="mt-5 text-[2.4rem] md:text-[3.1rem] font-medium tracking-[-0.03em] text-white">
                {content.heading}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#CCCCCC] max-w-xs">
                {content.subtitle}
              </p>
            </RevealOnScroll>
          </div>

          {/* Right 2-Column Executive Portrait Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-10">
            {content.members.map((member, idx) => {
              const isOpen = openBioId === member.id;
              return (
                <RevealOnScroll key={member.id} delayMs={(idx % 2) * 90}>
                  <div className="group">
                    {/* Card Image + Bio Flip Overlay */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onClick={() => toggleBio(member.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleBio(member.id);
                        }
                      }}
                      className="relative aspect-[4/4.35] rounded-2xl overflow-hidden bg-[#1E2433] border border-[#8DA5D6]/20 group-hover:border-[#b65d32]/60 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.65)] transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8DA5D6]"
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 400px"
                        className={`object-cover object-top transition-all duration-500 ${
                          isOpen
                            ? "scale-105 blur-sm opacity-30"
                            : "group-hover:scale-[1.03]"
                        }`}
                      />

                      {/* Subtle Arrow Cue in Corner */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                          isOpen
                            ? "bg-[#b65d32] text-white"
                            : "bg-[#1E2433]/65 text-white border border-[#8DA5D6]/30 opacity-90 group-hover:opacity-100 group-hover:bg-[#b65d32] group-hover:border-[#b65d32]"
                        }`}
                      >
                        {isOpen ? (
                          <CloseIcon className="w-4 h-4" />
                        ) : (
                          <ArrowRightIcon className="w-4 h-4" />
                        )}
                      </span>

                      {/* Experience and Qualifications Overlay */}
                      <div
                        className={`absolute inset-0 z-10 bg-gradient-to-br from-[#243f8a]/95 to-[#1E2433]/96 backdrop-blur-md p-7 flex flex-col justify-center transition-all duration-400 ease-out ${
                          isOpen
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-3 pointer-events-none"
                        }`}
                      >
                        <h4 className="text-[19px] font-semibold leading-snug text-white">
                          {content.experienceTitle}
                        </h4>
                        <ul className="mt-5 space-y-3.5 text-[13.5px] leading-[1.6] text-[#CCCCCC]">
                          {member.qualifications.map((item, qIdx) => (
                            <li key={qIdx} className="flex items-start gap-2.5">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#b65d32] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Executive Name & Title Below Card */}
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[18px] font-semibold text-white">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] text-[#8DA5D6]">
                          {member.role}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBio(member.id)}
                        className="mt-1 text-[12px] font-semibold text-[#8DA5D6] hover:text-[#b65d32] transition-colors cursor-pointer"
                      >
                        {isOpen ? "Close" : "Bio"}
                      </button>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
