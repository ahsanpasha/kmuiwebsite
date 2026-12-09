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
      const count = Math.min(54, Math.max(22, Math.floor((w * h) / 27000)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: i % 5 === 0 ? 2.1 : 1.3,
        accent: i % 6 === 0,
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
          ? "rgba(182, 93, 50, 0.72)"
          : "rgba(141, 165, 214, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 138) {
            const alpha = (1 - dist / 138) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.accent || q.accent
                ? `rgba(182, 93, 50, ${alpha * 0.9})`
                : `rgba(141, 165, 214, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 185) {
            const alpha = (1 - dist / 185) * 0.45;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = p.accent
              ? `rgba(182, 93, 50, ${alpha})`
              : `rgba(141, 165, 214, ${alpha})`;
            ctx.lineWidth = 1;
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
            className="object-cover object-center opacity-55 animate-hero-zoom"
          />
        </div>

        {/* Balanced Royal Blue (#243f8a) Overlay Keeping Building Clearly Visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(114deg, rgba(20, 36, 84, 0.78) 0%, rgba(36, 63, 138, 0.56) 52%, rgba(22, 39, 88, 0.68) 100%)",
          }}
        />

        {/* Cursor-Tracking Spotlight Glow */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(141, 165, 214, 0.18), rgba(182, 93, 50, 0.08) 38%, transparent 72%)`,
          }}
        />

        {/* Architectural Grid Revealed Near Cursor */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(141, 165, 214, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(141, 165, 214, 0.14) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: `radial-gradient(460px circle at ${spotlight.x}% ${spotlight.y}%, black 15%, transparent 78%)`,
            WebkitMaskImage: `radial-gradient(460px circle at ${spotlight.x}% ${spotlight.y}%, black 15%, transparent 78%)`,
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

      {/* Half-Emerging Interactive 3D Royal Blue Globe on Right Edge */}
      <div className="absolute right-[-135px] sm:right-[-165px] md:right-[-185px] lg:right-[-215px] xl:right-[-235px] bottom-[-145px] md:bottom-auto md:top-1/2 md:-translate-y-[48%] w-[400px] h-[400px] sm:w-[480px] sm:h-[480px] md:w-[540px] md:h-[540px] lg:w-[640px] lg:h-[640px] xl:w-[700px] xl:h-[700px] z-[8]">
        <InteractiveGlobe />
      </div>

      {/* Clean White Hero Typography */}
      <div className="relative z-20 pointer-events-none max-w-[1320px] w-full mx-auto px-6 md:px-10 pt-20 pb-10">
        <div className="pointer-events-auto max-w-[660px]">
          <h1 className="font-semibold tracking-[-0.035em] leading-[1.04] text-[2.6rem] sm:text-[3.5rem] md:text-[4.25rem] xl:text-[4.85rem] text-white drop-shadow-[0_4px_24px_rgba(12,22,54,0.45)] animate-fade-up">
            <span className="block">{content.titleLine1}</span>
            <span className="block mt-1.5">{content.titleLine2}</span>
          </h1>

          <p
            className="mt-6 max-w-[590px] text-white/95 text-[15.5px] sm:text-[17px] xl:text-[18.5px] leading-[1.7] font-normal drop-shadow-[0_2px_14px_rgba(12,22,54,0.45)] animate-fade-up"
            style={{ animationDelay: "110ms" }}
          >
            {content.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
