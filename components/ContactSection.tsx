"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SiteContent } from "@/lib/site-data";
import { CheckCircleIcon, ChevronDownIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface ContactSectionProps {
  content: SiteContent["contact"];
  onOpenModal: (modal: "partner" | "career") => void;
}

export function ContactSection({ content, onOpenModal }: ContactSectionProps) {
  const [subject, setSubject] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comments, setComments] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !fullName.trim() || !email.trim()) {
      setError(content.validationError);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubject("");
    setFullName("");
    setPhone("");
    setEmail("");
    setComments("");
    setSubmitted(false);
    setError("");
  };

  return (
    <section id="contact" className="bg-white pb-20 md:pb-28">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <RevealOnScroll>
          <div className="rounded-2xl overflow-hidden bg-[#F7F8FA] border border-[#CCCCCC]/75 shadow-[0_24px_56px_-32px_rgba(30,36,51,0.2)] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Architectural Card */}
            <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-[560px] overflow-hidden bg-[#8DA5D6]/25">
              <Image
                src="/Images/contact-tower.jpg"
                alt="KMUI corporate architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-bottom"
              />
              {/* Top Pale Frosted Sky Gradient for Crisp Charcoal Ink Readability */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(247, 248, 250, 0.96) 0%, rgba(247, 248, 250, 0.84) 44%, rgba(36, 63, 138, 0.14) 86%)",
                }}
              />

              <div className="relative z-10 p-8 md:p-11 max-w-md">
                <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
                  <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
                  <span>{content.badge}</span>
                </div>

                <h2 className="mt-5 text-[2rem] md:text-[2.45rem] font-medium tracking-[-0.025em] leading-[1.16] text-[#1E2433]">
                  {content.heading}
                </h2>

                <div className="mt-7 space-y-2.5 text-[13px] leading-relaxed text-[#1E2433]/75">
                  <p>
                    {content.partnerPrefix}{" "}
                    <button
                      type="button"
                      onClick={() => onOpenModal("partner")}
                      className="text-[#243f8a] hover:text-[#b65d32] hover:underline font-semibold transition-colors cursor-pointer"
                    >
                      {content.partnerLink}
                    </button>
                  </p>
                  <p>
                    {content.careerPrefix}{" "}
                    <button
                      type="button"
                      onClick={() => onOpenModal("career")}
                      className="text-[#243f8a] hover:text-[#b65d32] hover:underline font-semibold transition-colors cursor-pointer"
                    >
                      {content.careerLink}
                    </button>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Minimal Underline Form */}
            <div className="lg:col-span-7 p-8 sm:p-10 md:p-14 flex flex-col justify-center">
              {submitted ? (
                <div className="py-10 max-w-md animate-fade-up">
                  <div className="w-12 h-12 rounded-full bg-[#243f8a]/10 border border-[#8DA5D6]/50 flex items-center justify-center text-[#243f8a]">
                    <CheckCircleIcon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-5 text-[1.75rem] font-medium text-[#1E2433]">
                    {content.successTitle}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#1E2433]/75">
                    {content.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 inline-flex items-center px-6 py-2.5 rounded-lg bg-[#243f8a] hover:bg-[#b65d32] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                  >
                    {content.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <h3 className="text-[1.45rem] md:text-[1.65rem] font-medium text-[#1E2433]">
                    {content.formTitle}
                  </h3>

                  {/* Choose Subject */}
                  <div className="relative pt-2">
                    <select
                      aria-label={content.subjectPlaceholder}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={`w-full appearance-none bg-transparent border-b border-[#CCCCCC] focus:border-[#243f8a] pb-3.5 pr-8 text-[14.5px] outline-none transition-colors cursor-pointer ${
                        subject ? "text-[#1E2433] font-medium" : "text-[#1E2433]/55"
                      }`}
                    >
                      <option value="" disabled>
                        {content.subjectPlaceholder}
                      </option>
                      {content.subjects.map((opt) => (
                        <option key={opt} value={opt} className="text-[#1E2433]">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="w-4 h-4 text-[#243f8a] pointer-events-none absolute right-1 top-3.5" />
                  </div>

                  {/* Full Name */}
                  <div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={content.fullName}
                      className="w-full bg-transparent border-b border-[#CCCCCC] focus:border-[#243f8a] pb-3.5 text-[14.5px] text-[#1E2433] placeholder:text-[#1E2433]/55 outline-none transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={content.phone}
                      className="w-full bg-transparent border-b border-[#CCCCCC] focus:border-[#243f8a] pb-3.5 text-[14.5px] text-[#1E2433] placeholder:text-[#1E2433]/55 outline-none transition-colors"
                    />
                  </div>

                  {/* E-mail */}
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={content.email}
                      className="w-full bg-transparent border-b border-[#CCCCCC] focus:border-[#243f8a] pb-3.5 text-[14.5px] text-[#1E2433] placeholder:text-[#1E2433]/55 outline-none transition-colors"
                    />
                  </div>

                  {/* Comments */}
                  <div>
                    <textarea
                      rows={2}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      placeholder={content.comments}
                      className="w-full resize-none bg-transparent border-b border-[#CCCCCC] focus:border-[#243f8a] pb-3.5 text-[14.5px] text-[#1E2433] placeholder:text-[#1E2433]/55 outline-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p className="text-[13px] text-[#b65d32] font-semibold">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-9 py-3 rounded-lg bg-[#243f8a] hover:bg-[#b65d32] text-white text-[14px] font-semibold shadow-[0_14px_28px_-10px_rgba(36,63,138,0.5)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      {content.send}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
