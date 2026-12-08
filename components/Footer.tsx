"use client";

import React from "react";
import { SiteContent } from "@/lib/site-data";
import { ArrowUpIcon, LinkedInIcon, XSocialIcon } from "./Icons";
import { UzOmanLogo } from "./UzOmanLogo";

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
    <footer className="bg-[#F3F4F6] border-t border-slate-200/80">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Socials */}
          <div className="md:col-span-5 flex flex-col justify-between gap-10">
            <a href="#top" aria-label="UzOman Home" className="w-fit">
              <UzOmanLogo variant="dark" showSubtitle />
            </a>

            <div className="flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-md bg-[#031A4D] hover:bg-[#072B73] text-white flex items-center justify-center transition-colors"
              >
                <XSocialIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-md bg-[#031A4D] hover:bg-[#072B73] text-white flex items-center justify-center transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="text-[12.5px] font-medium text-[#64748B]">
              {footer.navigationTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-[14px] text-[#0A1629]">
              <li>
                <a href="#about" className="hover:text-[#1D4ED8] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#1D4ED8] transition-colors">
                  {nav.news}
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-[#1D4ED8] transition-colors"
                >
                  Investments
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("career")}
                  className="hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  {nav.career}
                </button>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#1D4ED8] transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-3">
            <h4 className="text-[12.5px] font-medium text-[#64748B]">
              {footer.contactsTitle}
            </h4>
            <div className="mt-4 space-y-4 text-[13.5px]">
              <div>
                <p className="text-[#64748B] text-[12px]">{footer.phoneLabel}</p>
                <a
                  href="tel:+998712050146"
                  className="mt-0.5 block font-medium text-[#0A1629] hover:text-[#1D4ED8] transition-colors"
                >
                  +998 (71) 205-01-46
                </a>
              </div>
              <div>
                <p className="text-[#64748B] text-[12px]">{footer.emailLabel}</p>
                <a
                  href="mailto:info@uzoman.uz"
                  className="mt-0.5 block font-medium text-[#0A1629] hover:text-[#1D4ED8] transition-colors"
                >
                  info@uzoman.uz
                </a>
              </div>
              <div>
                <p className="text-[#64748B] text-[12px]">{footer.addressLabel}</p>
                <p className="mt-0.5 text-[#334155] leading-relaxed">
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
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0A1629] hover:text-[#1D4ED8] transition-colors group cursor-pointer"
            >
              <span>{footer.backToTop}</span>
              <ArrowUpIcon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Dark Navy Legal Strip */}
      <div className="bg-[#021542] text-white/80 text-[12px]">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenModal("privacy")}
            className="hover:text-white transition-colors cursor-pointer"
          >
            {footer.privacyPolicy}
          </button>
          <span className="text-white/90">{footer.companyLegal}</span>
          <span className="text-white/70">{footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
