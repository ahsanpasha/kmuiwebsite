"use client";

import React from "react";
import { SiteContent } from "@/lib/site-data";
import { ArrowUpIcon, LinkedInIcon, XSocialIcon } from "./Icons";
import { KmLogo } from "./KmLogo";

interface FooterProps {
  footer: SiteContent["footer"];
  nav: SiteContent["nav"];
  onOpenModal: (modal: "career" | "privacy") => void;
}

export function Footer({ footer, nav, onOpenModal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#F5F6F8] border-t border-[#CCCCCC]/75">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Socials */}
          <div className="md:col-span-5 flex flex-col justify-between gap-10">
            <a href="#top" aria-label="KMUI Home" className="w-fit">
              <KmLogo variant="dark" />
            </a>

            <div className="flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-md bg-[#243f8a] hover:bg-[#b65d32] text-white flex items-center justify-center transition-colors"
              >
                <XSocialIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-md bg-[#243f8a] hover:bg-[#b65d32] text-white flex items-center justify-center transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#243f8a]">
              {footer.navigationTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-[14px] font-medium text-[#1E2433]">
              <li>
                <a href="#about" className="hover:text-[#b65d32] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#b65d32] transition-colors">
                  {nav.news}
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-[#b65d32] transition-colors"
                >
                  {nav.portfolio}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("career")}
                  className="hover:text-[#b65d32] transition-colors cursor-pointer"
                >
                  {nav.career}
                </button>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#b65d32] transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-3">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#243f8a]">
              {footer.contactsTitle}
            </h4>
            <div className="mt-4 space-y-4 text-[13.5px]">
              <div>
                <p className="text-[#1E2433]/55 text-[12px]">{footer.phoneLabel}</p>
                <p className="mt-0.5 font-semibold text-[#1E2433]">
                  Pakistan • UK • United States
                </p>
              </div>
              <div>
                <p className="text-[#1E2433]/55 text-[12px]">{footer.emailLabel}</p>
                <a
                  href="mailto:info@kmui.com"
                  className="mt-0.5 block font-semibold text-[#1E2433] hover:text-[#b65d32] transition-colors"
                >
                  info@kmui.com
                </a>
              </div>
              <div>
                <p className="text-[#1E2433]/55 text-[12px]">{footer.addressLabel}</p>
                <p className="mt-0.5 text-[#1E2433]/80 leading-relaxed">
                  {footer.addressValue}
                </p>
              </div>
            </div>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#243f8a] hover:text-[#b65d32] transition-colors group cursor-pointer"
            >
              <span>{footer.backToTop}</span>
              <ArrowUpIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Charcoal Legal Strip with Subtle Gold Rust Accent Border */}
      <div className="bg-[#1E2433] border-t-2 border-[#b65d32]/70 text-[#CCCCCC] text-[12px]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenModal("privacy")}
            className="hover:text-[#8DA5D6] transition-colors cursor-pointer"
          >
            {footer.privacyPolicy}
          </button>
          <span className="text-white font-medium">{footer.companyLegal}</span>
          <span className="text-[#8DA5D6]">{footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
