"use client";

import React, { useEffect, useState } from "react";
import { Language, SiteContent } from "@/lib/site-data";
import { UzOmanLogo } from "./UzOmanLogo";
import { CloseIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  content: SiteContent["nav"];
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenModal: (modal: "partner" | "career") => void;
}

export function Navbar({
  content,
  lang,
  onLanguageChange,
  onOpenModal,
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
    { label: content.about, href: "#about", type: "anchor" as const },
    { label: content.portfolio, href: "#portfolio", type: "anchor" as const },
    { label: content.news, href: "#news", type: "anchor" as const },
    { label: content.career, href: "#career", type: "modal-career" as const },
    { label: content.contact, href: "#contact", type: "anchor" as const },
    {
      label: content.becomePartner,
      href: "#partner",
      type: "modal-partner" as const,
    },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof navLinks)[number]
  ) => {
    if (item.type === "modal-career") {
      e.preventDefault();
      setMobileOpen(false);
      onOpenModal("career");
      return;
    }
    if (item.type === "modal-partner") {
      e.preventDefault();
      setMobileOpen(false);
      onOpenModal("partner");
      return;
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#CCCCCC]/70 shadow-[0_10px_32px_-14px_rgba(30,36,51,0.16)] py-3.5"
          : "bg-gradient-to-b from-[#1E2433]/65 via-[#1E2433]/25 to-transparent py-5"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        <a href="#top" aria-label="UzOman Home" className="shrink-0">
          <UzOmanLogo variant={scrolled ? "dark" : "light"} />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-8"
        >
          {navLinks.map((item) => {
            if (item.type === "modal-partner") {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 ${
                    scrolled
                      ? "bg-[#243f8a] hover:bg-[#b65d32] text-white shadow-[0_10px_24px_-10px_rgba(36,63,138,0.45)]"
                      : "bg-[#b65d32] hover:bg-[#9e4e28] text-white border border-white/15 shadow-[0_10px_24px_-10px_rgba(182,93,50,0.6)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`text-[14px] font-medium tracking-[-0.01em] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                  scrolled
                    ? "text-[#1E2433] hover:text-[#243f8a] after:bg-[#b65d32]"
                    : "text-white/90 hover:text-white after:bg-[#b65d32]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Language Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <div
            className={`flex items-center gap-2 text-[13px] font-medium ${
              scrolled ? "text-[#1E2433]/45" : "text-[#8DA5D6]/80"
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
        <div className="lg:hidden bg-white border-t border-[#CCCCCC]/70 shadow-xl px-6 py-5 space-y-2">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={
                item.type === "modal-partner"
                  ? "mt-3 block text-center py-3 rounded-lg text-[14px] font-semibold bg-[#243f8a] hover:bg-[#b65d32] text-white transition-colors"
                  : "block py-2.5 text-[15px] font-medium text-[#1E2433] hover:text-[#243f8a] border-b border-[#CCCCCC]/45 last:border-0"
              }
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
