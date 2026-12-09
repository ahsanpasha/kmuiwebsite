"use client";

import React, { useEffect, useState } from "react";
import { Language, SiteContent } from "@/lib/site-data";
import { KmLogo } from "./KmLogo";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  content: SiteContent["nav"];
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenModal?: (modal: "partner" | "career") => void;
}

export function Navbar({
  content,
  lang,
  onLanguageChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: content.about, href: "#about" },
    { label: content.portfolio, href: "#portfolio" },
    { label: content.ventures, href: "#ventures" },
    { label: content.investors, href: "#investors" },
    { label: content.news, href: "#news" },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#CCCCCC]/70 shadow-[0_10px_32px_-14px_rgba(30,36,51,0.16)] py-3.5"
          : "bg-gradient-to-b from-[#132048]/75 via-[#132048]/30 to-transparent py-5"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        <a href="#top" aria-label="KMUI Home" className="shrink-0">
          <KmLogo variant={scrolled ? "dark" : "light"} />
        </a>

        {/* Desktop Primary Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className={`text-[14px] font-medium tracking-[-0.01em] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                scrolled
                  ? "text-[#1E2433] hover:text-[#243f8a] after:bg-[#b65d32]"
                  : "text-white/90 hover:text-white after:bg-[#b65d32]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right End: Language Switcher + Premium Contact Us Button */}
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div
            className={`flex items-center gap-1.5 text-[12.5px] font-medium ${
              scrolled ? "text-[#1E2433]/45" : "text-[#8DA5D6]/85"
            }`}
          >
            <button
              type="button"
              onClick={() => onLanguageChange("en")}
              className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                lang === "en"
                  ? scrolled
                    ? "text-[#243f8a] font-semibold"
                    : "text-white font-semibold"
                  : scrolled
                  ? "hover:text-[#1E2433]"
                  : "hover:text-white/90"
              }`}
            >
              EN
            </button>
            <span className="opacity-40">|</span>
            <button
              type="button"
              onClick={() => onLanguageChange("ru")}
              className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                lang === "ru"
                  ? scrolled
                    ? "text-[#243f8a] font-semibold"
                    : "text-white font-semibold"
                  : scrolled
                  ? "hover:text-[#1E2433]"
                  : "hover:text-white/90"
              }`}
            >
              RU
            </button>
          </div>

          <a
            href="#contact"
            className={`hidden sm:inline-flex group items-center gap-2.5 pl-5 pr-2 py-2 rounded-full text-[13.5px] font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${
              scrolled
                ? "bg-gradient-to-r from-[#243f8a] to-[#1a2f6b] hover:from-[#b65d32] hover:to-[#9f4f28] text-white shadow-[0_12px_28px_-10px_rgba(36,63,138,0.55)] border border-[#243f8a]/20"
                : "bg-gradient-to-r from-[#b65d32] to-[#c96a3b] hover:from-[#c96a3b] hover:to-[#b65d32] text-white shadow-[0_14px_30px_-10px_rgba(182,93,50,0.75)] border border-white/25 backdrop-blur-md"
            }`}
          >
            <span>{content.contact}</span>
            <span className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
              <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-[#1E2433] hover:bg-[#CCCCCC]/30"
                : "text-white hover:bg-white/10"
            }`}
          >
            {mobileOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#CCCCCC]/70 shadow-xl px-6 py-5 space-y-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block py-2.5 text-[15px] font-medium text-[#1E2433] hover:text-[#243f8a] border-b border-[#CCCCCC]/45 last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="mt-4 flex items-center justify-center gap-2 py-3 rounded-full text-[14px] font-semibold bg-gradient-to-r from-[#243f8a] to-[#1a2f6b] hover:from-[#b65d32] hover:to-[#9f4f28] text-white shadow-md transition-all"
          >
            <span>{content.contact}</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
