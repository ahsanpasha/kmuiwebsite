"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Language, NewsArticle, PortfolioItem } from "@/lib/site-data";
import { ArrowUpRightIcon, CloseIcon } from "./Icons";

export type ModalState =
  | { type: "none" }
  | { type: "about" }
  | { type: "partner" }
  | { type: "career" }
  | { type: "privacy" }
  | { type: "cases"; items: PortfolioItem[] }
  | { type: "news-all"; articles: NewsArticle[] }
  | { type: "article"; article: NewsArticle };

interface InfoModalsProps {
  modal: ModalState;
  lang: Language;
  onClose: () => void;
  onOpenArticle: (article: NewsArticle) => void;
  onJumpToContact: () => void;
}

export function InfoModals({
  modal,
  lang,
  onClose,
  onOpenArticle,
  onJumpToContact,
}: InfoModalsProps) {
  useEffect(() => {
    if (modal.type === "none") return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [modal.type, onClose]);

  if (modal.type === "none") return null;

  const isRu = lang === "ru";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#021132]/70 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white text-[#0A1629] shadow-2xl border border-slate-200 p-7 sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#0A1629] transition-colors cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {modal.type === "article" && (
          <div>
            <div className="flex flex-wrap gap-2">
              {modal.article.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-slate-100 text-[12px] font-medium text-[#475569]"
                >
                  {t}
                </span>
              ))}
            </div>
            <h2 className="mt-4 text-[1.6rem] sm:text-[2rem] font-medium leading-tight text-[#0A1629]">
              {modal.article.title}
            </h2>
            <div className="mt-3 text-[13px] text-[#64748B] flex items-center gap-4">
              <span>{modal.article.date}</span>
              <span>{modal.article.readTime}</span>
            </div>
            <div className="mt-6 relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
              <Image
                src={modal.article.image}
                alt={modal.article.title}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>
            <div className="mt-7 space-y-4 text-[15px] leading-[1.75] text-[#334155]">
              {modal.article.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {modal.type === "news-all" && (
          <div>
            <h2 className="text-[1.8rem] font-medium text-[#0A1629]">
              {isRu ? "Все новости и публикации" : "All News & Publications"}
            </h2>
            <p className="mt-2 text-[14px] text-[#64748B]">
              {isRu
                ? "Последние события и отчеты UzOman."
                : "Latest corporate announcements, investments, and annual reports."}
            </p>
            <div className="mt-7 space-y-5">
              {modal.articles.map((article) => (
                <div
                  key={article.id}
                  onClick={() => onOpenArticle(article)}
                  className="flex flex-col sm:flex-row gap-5 p-4 rounded-xl border border-slate-200 hover:border-[#031A4D] transition-colors cursor-pointer group"
                >
                  <div className="relative w-full sm:w-44 aspect-[16/10] rounded-lg overflow-hidden shrink-0 bg-slate-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <span className="text-[12px] text-[#64748B]">
                        {article.date} • {article.readTime}
                      </span>
                      <h3 className="mt-1 text-[17px] font-medium text-[#0A1629] group-hover:text-[#031A4D]">
                        {article.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[#475569]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === "cases" && (
          <div>
            <h2 className="text-[1.8rem] font-medium text-[#0A1629]">
              {isRu ? "Инвестиционные кейсы UzOman" : "UzOman Portfolio Case Studies"}
            </h2>
            <p className="mt-2 text-[14px] text-[#64748B]">
              {isRu
                ? "Ключевые секторы и стратегические активы под управлением."
                : "Six high-impact sectors driving sustainable economic growth across Uzbekistan."}
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {modal.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 p-5 bg-[#F8FAFC]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      {item.sectorTag}
                    </span>
                    <span className="text-[11.5px] font-medium text-[#475569]">
                      {item.keyMetric}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[17px] font-medium text-[#0A1629]">
                    {item.title.replace("\n", " ")}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === "about" && (
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
              {isRu ? "О КОМПАНИИ" : "INSTITUTIONAL OVERVIEW"}
            </span>
            <h2 className="mt-2 text-[1.85rem] font-medium text-[#0A1629]">
              {isRu
                ? "Узбекско-Оманская Инвестиционная Компания"
                : "Uzbek-Oman Investment Company"}
            </h2>
            <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-[#475569]">
              <p>
                {isRu
                  ? "Созданная в 2010 году при участии Фонда реконструкции и развития Республики Узбекистан (ФРРУ) и Инвестиционного управления Омана (OIA), компания UzOman выступает мостом между суверенным капиталом Персидского залива и растущим частным сектором Узбекистана."
                  : "Founded in 2010 as a bilateral sovereign partnership between the Uzbekistan Fund for Reconstruction & Development (UFRD) and Oman Investment Authority (OIA), UzOman serves as a flagship institutional private equity investor in Uzbekistan."}
              </p>
              <p>
                {isRu
                  ? "Мы придерживаемся строгих международных стандартов корпоративного управления, ESG и финансовой прозрачности, создавая долгосрочную стоимость для акционеров и общества."
                  : "With US $300 million in committed capital and over US $270 million in Net Asset Value, our team partners with category-leading founders and industrial operators under strict international governance and ESG standards."}
              </p>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              <div>
                <p className="text-2xl font-light text-[#031A4D]">2010</p>
                <p className="text-[12px] text-[#64748B]">
                  {isRu ? "Год основания" : "Established"}
                </p>
              </div>
              <div>
                <p className="text-2xl font-light text-[#031A4D]">$300M</p>
                <p className="text-[12px] text-[#64748B]">
                  {isRu ? "Уставный капитал" : "Committed Capital"}
                </p>
              </div>
              <div>
                <p className="text-2xl font-light text-[#031A4D]">6</p>
                <p className="text-[12px] text-[#64748B]">
                  {isRu ? "Секторов" : "Core Sectors"}
                </p>
              </div>
            </div>
          </div>
        )}

        {modal.type === "partner" && (
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
              {isRu ? "ПАРТНЕРСТВО" : "INVESTMENT MANDATE"}
            </span>
            <h2 className="mt-2 text-[1.85rem] font-medium text-[#0A1629]">
              {isRu ? "Стать партнером UzOman" : "Become a Strategic Partner"}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#475569]">
              {isRu
                ? "Мы рассматриваем инвестиционные проекты и соинвестиции в сферах логистики, коммерческой недвижимости, ритейла, финансовых услуг, гостиничного бизнеса и образования."
                : "UzOman partners with growth-stage enterprises, institutional co-investors, and regional operators seeking long-term equity capital and strategic governance across Uzbekistan."}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F4F6F9]">
                <p className="text-[12px] font-semibold text-[#031A4D]">
                  {isRu ? "Типовой чек" : "Target Equity Ticket"}
                </p>
                <p className="mt-1 text-[14px] text-[#475569]">
                  US $5M – US $35M
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F4F6F9]">
                <p className="text-[12px] font-semibold text-[#031A4D]">
                  {isRu ? "Горизонт инвестиций" : "Investment Horizon"}
                </p>
                <p className="mt-1 text-[14px] text-[#475569]">
                  {isRu ? "Долгосрочный рост (5–8+ лет)" : "Long-term growth (5–8+ years)"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToContact();
              }}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#031A4D] hover:bg-[#062973] text-white text-[14px] font-medium cursor-pointer"
            >
              <span>{isRu ? "Перейти к форме заявки" : "Submit Investment Inquiry"}</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </button>
          </div>
        )}

        {modal.type === "career" && (
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#1D4ED8]">
              {isRu ? "КАРЬЕРА" : "CAREERS AT UZOMAN"}
            </span>
            <h2 className="mt-2 text-[1.85rem] font-medium text-[#0A1629]">
              {isRu ? "Присоединяйтесь к нашей команде" : "Build Your Career With Us"}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#475569]">
              {isRu
                ? "Мы приглашаем амбициозных аналитиков, специалистов по M&A, финансам и корпоративному праву в наш офис в Ташкенте."
                : "We seek analytical, driven professionals across private equity, corporate finance, legal structuring, and portfolio operations in Tashkent."}
            </p>
            <div className="mt-6 space-y-3">
              {[
                {
                  role: isRu
                    ? "Инвестиционный аналитик (Private Equity)"
                    : "Investment Analyst — Private Equity",
                  loc: "Tashkent, Full-time",
                },
                {
                  role: isRu
                    ? "Менеджер по корпоративному управлению"
                    : "Portfolio Finance & Reporting Manager",
                  loc: "Tashkent, Full-time",
                },
              ].map((job) => (
                <div
                  key={job.role}
                  className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-[15px] text-[#0A1629]">
                      {job.role}
                    </p>
                    <p className="text-[12.5px] text-[#64748B]">{job.loc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToContact();
                    }}
                    className="px-4 py-2 rounded-lg bg-[#F1F5F9] hover:bg-[#031A4D] hover:text-white text-[12.5px] font-semibold text-[#031A4D] transition-colors cursor-pointer"
                  >
                    {isRu ? "Откликнуться" : "Apply"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === "privacy" && (
          <div>
            <h2 className="text-[1.75rem] font-medium text-[#0A1629]">
              {isRu ? "Политика конфиденциальности" : "Privacy Policy"}
            </h2>
            <div className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-[#475569]">
              <p>
                {isRu
                  ? "ООО «Узбекско-Оманская Инвестиционная Компания» уважает вашу конфиденциальность и обрабатывает контактные данные исключительно для рассмотрения деловых запросов."
                  : "Uzbek-Oman Investment Company LLC respects your privacy. Any information submitted via our contact forms is used solely to review partnership, investor relations, or recruitment inquiries."}
              </p>
              <p>
                {isRu
                  ? "Мы не передаем персональные данные третьим лицам без законных оснований."
                  : "We do not sell or share personal contact information with third parties for marketing purposes."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
