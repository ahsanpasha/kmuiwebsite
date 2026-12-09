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
/*  */ className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E2433]/75 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white text-[#1E2433] shadow-[0_32px_72px_-20px_rgba(30,36,51,0.55)] border border-[#CCCCCC]/80 p-7 sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F6F8] hover:bg-[#243f8a] hover:text-white border border-[#CCCCCC]/60 flex items-center justify-center text-[#1E2433] transition-colors cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {modal.type === "article" && (
          <div>
            <div className="flex flex-wrap gap-2">
              {modal.article.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#243f8a]/[0.08] border border-[#8DA5D6]/40 text-[12px] font-semibold text-[#243f8a]"
                >
                  {t}
                </span>
              ))}
            </div>
            <h2 className="mt-4 text-[1.6rem] sm:text-[2rem] font-semibold leading-tight text-[#1E2433]">
              {modal.article.title}
            </h2>
            <div className="mt-3 text-[13px] text-[#1E2433]/60 font-medium flex items-center gap-4">
              <span>{modal.article.date}</span>
              <span>{modal.article.readTime}</span>
            </div>
            <div className="mt-6 relative aspect-[16/9] rounded-xl overflow-hidden bg-[#F5F6F8] border border-[#CCCCCC]/60">
              <Image
                src={modal.article.image}
                alt={modal.article.title}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>
            <div className="mt-7 space-y-4 text-[15px] leading-[1.75] text-[#1E2433]/80">
              {modal.article.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {modal.type === "news-all" && (
          <div>
            <h2 className="text-[1.8rem] font-semibold text-[#1E2433]">
              {isRu ? "Все новости и публикации" : "All News & Publications"}
            </h2>
            <p className="mt-2 text-[14px] text-[#1E2433]/65">
              {isRu
                ? "Последние события и инициативы KMUI."
                : "Latest corporate announcements, ventures, and international expansion updates."}
            </p>
            <div className="mt-7 space-y-5">
              {modal.articles.map((article) => (
                <div
                  key={article.id}
                  onClick={() => onOpenArticle(article)}
                  className="flex flex-col sm:flex-row gap-5 p-4 rounded-xl border border-[#CCCCCC]/75 hover:border-[#243f8a] transition-colors cursor-pointer group"
                >
                  <div className="relative w-full sm:w-44 aspect-[16/10] rounded-lg overflow-hidden shrink-0 bg-[#F5F6F8]">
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
                      <span className="text-[12px] font-medium text-[#b65d32]">
                        {article.date} • {article.readTime}
                      </span>
                      <h3 className="mt-1 text-[17px] font-semibold text-[#1E2433] group-hover:text-[#243f8a]">
                        {article.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[#1E2433]/75">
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
            <h2 className="text-[1.8rem] font-semibold text-[#1E2433]">
              {isRu ? "Портфель проектов KMUI" : "KMUI Portfolio Sectors"}
            </h2>
            <p className="mt-2 text-[14px] text-[#1E2433]/65">
              {isRu
                ? "Шесть ключевых направлений, формирующих международный рост группы."
                : "Six core verticals driving sustainable growth across Pakistan, the United Kingdom, and the United States."}
            </p>
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {modal.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#CCCCCC]/75 p-5 bg-[#F8F9FC] hover:border-[#8DA5D6] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b65d32]">
                      {item.sectorTag}
                    </span>
                    <span className="text-[11.5px] font-semibold text-[#243f8a]">
                      {item.keyMetric}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[17px] font-semibold text-[#1E2433]">
                    {item.title.replace("\n", " ")}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#1E2433]/75">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === "about" && (
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#b65d32]">
              {isRu ? "О ГРУППЕ" : "GROUP OVERVIEW"}
            </span>
            <h2 className="mt-2 text-[1.85rem] font-semibold text-[#1E2433]">
              {isRu
                ? "KM Ustawana International (KMUI)"
                : "KM Ustawana International (KMUI)"}
            </h2>
            <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-[#1E2433]/75">
              <p>
                {isRu
                  ? "KM Ustawana International (KMUI) — диверсифицированная бизнес-группа с операциями в различных отраслях и на международных рынках: глобальная электронная коммерция, гостеприимство, рабочие пространства, цифровые и лайфстайл-проекты."
                  : "KM Ustawana International (KMUI) is a diversified business group with operations and interests across multiple industries and international markets. We build, manage, and grow businesses through strategic investments, partnerships, and disciplined execution."}
              </p>
              <p>
                {isRu
                  ? "Имея присутствие в Пакистане, Великобритании и США и 6 глобальных офисов, мы объединяем команду из более чем 100 специалистов и свыше 10 лет опыта."
                  : "Our portfolio spans global e-commerce, hospitality, workspaces, digital ventures, and lifestyle businesses, supported by professional consultancy and investment management services across Pakistan, the United Kingdom, and the United States."}
              </p>
            </div>
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#CCCCCC]/75">
              <div>
                <p className="text-2xl font-semibold text-[#243f8a]">10+</p>
                <p className="text-[12px] text-[#1E2433]/65">
                  {isRu ? "Проектов" : "Projects"}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#b65d32]">100+</p>
                <p className="text-[12px] text-[#1E2433]/65">
                  {isRu ? "Специалистов" : "People"}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#243f8a]">10+</p>
                <p className="text-[12px] text-[#1E2433]/65">
                  {isRu ? "Лет опыта" : "Years Experience"}
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-[#b65d32]">6</p>
                <p className="text-[12px] text-[#1E2433]/65">
                  {isRu ? "Офисов в мире" : "Global Offices"}
                </p>
              </div>
            </div>
          </div>
        )}

        {modal.type === "partner" && (
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#b65d32]">
              {isRu ? "ПАРТНЕРСТВО" : "STRATEGIC PARTNERSHIPS"}
            </span>
            <h2 className="mt-2 text-[1.85rem] font-semibold text-[#1E2433]">
              {isRu ? "Стать партнером KMUI" : "Become a Strategic Partner"}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#1E2433]/75">
              {isRu
                ? "Мы развиваем стратегические партнерства и совместные предприятия в сферах глобального e-commerce, ресторанных франшиз, бренд-партнерств, консалтинга и международной экспансии."
                : "KMUI collaborates with ambitious founders, global consumer brands, and franchise operators seeking strategic capital, operational consultancy, and international expansion."}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F8F9FC] border border-[#CCCCCC]/70">
                <p className="text-[12px] font-semibold text-[#243f8a]">
                  {isRu ? "Международные рынки" : "International Presence"}
                </p>
                <p className="mt-1 text-[14px] font-medium text-[#1E2433]">
                  Pakistan • United Kingdom • United States
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F8F9FC] border border-[#CCCCCC]/70">
                <p className="text-[12px] font-semibold text-[#243f8a]">
                  {isRu ? "Модель сотрудничества" : "Partnership Focus"}
                </p>
                <p className="mt-1 text-[14px] font-medium text-[#1E2433]">
                  {isRu ? "Совместные предприятия и рост" : "Joint Ventures, Advisory & Scale"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToContact();
              }}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#243f8a] hover:bg-[#b65d32] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              <span>{isRu ? "Перейти к форме заявки" : "Submit Partnership Inquiry"}</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </button>
          </div>
        )}

        {modal.type === "career" && (
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-widest text-[#b65d32]">
              {isRu ? "КАРЬЕРА" : "CAREERS AT KMUI"}
            </span>
            <h2 className="mt-2 text-[1.85rem] font-semibold text-[#1E2433]">
              {isRu ? "Присоединяйтесь к нашей команде" : "Build Your Career With Us"}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#1E2433]/75">
              {isRu
                ? "Мы объединяем более 100 специалистов в 6 международных офисах в Пакистане, Великобритании и США."
                : "Join our 100+ person team across 6 global offices in Pakistan, the United Kingdom, and the United States across digital commerce, investment management, hospitality, and consultancy."}
            </p>
            <div className="mt-6 space-y-3">
              {[
                {
                  role: isRu
                    ? "Менеджер по глобальному E-Commerce"
                    : "Global E-Commerce & Brand Growth Lead",
                  loc: "PK / UK / US — Full-time",
                },
                {
                  role: isRu
                    ? "Консультант по инвестициям и стратегии"
                    : "Investment & Business Consultancy Associate",
                  loc: "International Offices — Full-time",
                },
              ].map((job) => (
                <div
                  key={job.role}
                  className="p-4 rounded-xl border border-[#CCCCCC]/75 hover:border-[#8DA5D6] flex items-center justify-between gap-4 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-[15px] text-[#1E2433]">
                      {job.role}
                    </p>
                    <p className="text-[12.5px] text-[#1E2433]/60">{job.loc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToContact();
                    }}
                    className="px-4 py-2 rounded-lg bg-[#243f8a]/10 hover:bg-[#243f8a] hover:text-white text-[12.5px] font-semibold text-[#243f8a] transition-colors cursor-pointer"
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
            <h2 className="text-[1.75rem] font-semibold text-[#1E2433]">
              {isRu ? "Политика конфиденциальности" : "Privacy Policy"}
            </h2>
            <div className="mt-4 space-y-3.5 text-[14px] leading-relaxed text-[#1E2433]/75">
              <p>
                {isRu
                  ? "KM Ustawana International (KMUI) уважает вашу конфиденциальность и использует контактные данные исключительно для рассмотрения деловых запросов."
                  : "KM Ustawana International (KMUI) respects your privacy. Any information submitted via our contact forms is used solely to review partnership, consultancy, investment, or recruitment inquiries."}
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
