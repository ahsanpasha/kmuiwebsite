"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SiteContent } from "@/lib/site-data";
import { InteractiveGlobe } from "./InteractiveGlobe";

interface HeroSectionProps {
  content: SiteContent["hero"];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
}

export function HeroSection({ content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const [spotlight, setSpotlight] = useState({ x: 65, y: 42 });

  // Interactive constellation network canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number) => {
      const count = Math.min(62, Math.max(26, Math.floor((w * h) / 23000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        radius: i % 5 === 0 ? 2.5 : 1.65,
        accent: i % 5 === 0,
      }));
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(width, height);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 15000 && distSq > 4) {
              const force = (1 - distSq / 15000) * 0.35;
              const dist = Math.sqrt(distSq);
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.accent
          ? "rgba(227, 147, 107, 0.88)"
          : "rgba(182, 206, 250, 0.78)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 152) {
            const alpha = (1 - dist / 152) * 0.36;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.accent || q.accent
                ? `rgba(227, 147, 107, ${alpha * 0.95})`
                : `rgba(176, 202, 248, ${alpha})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 210) {
            const alpha = (1 - dist / 210) * 0.68;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = p.accent
              ? `rgba(227, 147, 107, ${alpha})`
              : `rgba(195, 218, 255, ${alpha})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };
    setSpotlight({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleSectionMouseLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative min-h-[100dvh] h-[100dvh] w-full flex items-center overflow-hidden bg-[#182b60]"
    >
      {/* Background Architectural Building Layer + Parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-[-3%] transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${(spotlight.x - 50) * -0.12}px, ${
              (spotlight.y - 50) * -0.12
            }px, 0) scale(1.04)`,
          }}
        >
          <Image
            src="/Images/hero-skyline.jpg"
            alt="Modern corporate glass skyscrapers"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-[0.38] animate-hero-zoom"
          />
        </div>

        {/* Balanced Royal Blue (#243f8a) Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(114deg, rgba(19, 34, 80, 0.84) 0%, rgba(36, 63, 138, 0.68) 52%, rgba(22, 39, 88, 0.78) 100%)",
          }}
        />

        {/* Cursor-Tracking Spotlight Glow */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(165, 194, 248, 0.24), rgba(182, 93, 50, 0.10) 38%, transparent 72%)`,
          }}
        />

        {/* Architectural Grid Revealed Near Cursor */}
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(173, 200, 248, 0.20) 1px, transparent 1px), linear-gradient(to bottom, rgba(173, 200, 248, 0.20) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, black 18%, transparent 78%)`,
            WebkitMaskImage: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, black 18%, transparent 78%)`,
          }}
        />

        {/* Subtle Ambient Depth Orbs */}
        <div className="absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full bg-[#243f8a]/30 blur-[120px] animate-glow" />
        <div className="absolute right-[4%] bottom-[8%] w-[380px] h-[380px] rounded-full bg-[#b65d32]/14 blur-[120px]" />
      </div>

      {/* Interactive Constellation Network Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[1]"
      />

      {/* Interactive 3D Royal Blue Globe Bottom-Aligned on Right Edge */}
      <div className="absolute right-[-105px] sm:right-[-125px] md:right-[-145px] lg:right-[-165px] xl:right-[-175px] bottom-0 translate-y-[5%] w-[410px] h-[410px] sm:w-[480px] sm:h-[480px] md:w-[540px] md:h-[540px] lg:w-[625px] lg:h-[625px] xl:w-[705px] xl:h-[705px] z-[8]">
        <InteractiveGlobe />
      </div>

      {/* Clean White Hero Typography Matching Reference */}
      <div className="relative z-20 pointer-events-none max-w-[1320px] w-full mx-auto px-6 md:px-10 pt-20 pb-10">
        <div className="pointer-events-auto max-w-[640px]">
          <h1 className="uppercase tracking-[0.015em] leading-[1.06] text-[1.8rem] sm:text-[2.65rem] md:text-[3.3rem] lg:text-[3.65rem] xl:text-[4.1rem] text-white drop-shadow-[0_4px_24px_rgba(12,22,54,0.45)] animate-fade-up">
            <span className="block font-normal">{content.titleLine1}</span>
            <span className="block font-bold mt-1 whitespace-nowrap">
              {content.titleLine2}
            </span>
          </h1>

          <ul
            className="mt-5 sm:mt-6 space-y-0.5 text-[1.1rem] sm:text-[1.25rem] md:text-[1.4rem] leading-[1.42] text-white drop-shadow-[0_2px_14px_rgba(12,22,54,0.4)] animate-fade-up"
            style={{ animationDelay: "90ms" }}
          >
            {content.statements.map((item) => (
              <li key={item.bold}>
                <span className="font-normal text-white/95">{item.prefix}</span>{" "}
                <span className="font-bold text-white">{item.bold}</span>
              </li>
            ))}
          </ul>

          <p
            className="mt-6 sm:mt-7 max-w-[590px] text-white/90 text-[15px] sm:text-[16.5px] xl:text-[17.5px] leading-[1.6] font-normal drop-shadow-[0_2px_14px_rgba(12,22,54,0.45)] animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            {content.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
