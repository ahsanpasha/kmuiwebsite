"use client";

import React from "react";
import Image from "next/image";
import { NewsArticle, SiteContent } from "@/lib/site-data";
import { ArrowUpRightIcon } from "./Icons";
import { RevealOnScroll } from "./RevealOnScroll";

interface NewsSectionProps {
  content: SiteContent["news"];
  onReadArticle: (article: NewsArticle) => void;
  onViewAllNews: () => void;
}

export function NewsSection({
  content,
  onReadArticle,
  onViewAllNews,
}: NewsSectionProps) {
  return (
    <section id="news" className="bg-white py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#334155]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A1629]" />
                <span>{content.badge}</span>
              </div>
              <h2 className="mt-4 text-[2.25rem] md:text-[2.95rem] font-normal tracking-[-0.03em] text-[#0A1629]">
                {content.heading}
              </h2>
            </div>

            <button
              type="button"
              onClick={onViewAllNews}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0A1629] hover:text-[#1D4ED8] transition-colors group self-start sm:self-end cursor-pointer"
            >
              <span>{content.viewAll}</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </RevealOnScroll>

        {/* 3-Column News Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.articles.map((article, idx) => (
            <RevealOnScroll key={article.id} delayMs={idx * 80}>
              <article
                onClick={() => onReadArticle(article)}
                className="group flex flex-col h-full cursor-pointer"
              >
                {/* Cover Image */}
                <div className="relative aspect-[16/11.5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F5F9] border border-slate-200/70 text-[11.5px] font-medium text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-[18px] md:text-[19px] font-medium leading-[1.38] text-[#0A1629] group-hover:text-[#031A4D] transition-colors flex-1">
                  {article.title}
                </h3>

                {/* Meta & Read Link */}
                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4 text-[12.5px]">
                  <div className="flex items-center gap-4 text-[#64748B]">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <span className="font-semibold text-[#0A1629] group-hover:text-[#1D4ED8] transition-colors">
                    {content.readArticle}
                  </span>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
