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
              <div className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#243f8a]">
                <span className="w-2 h-2 rounded-full bg-[#b65d32]" />
                <span>{content.badge}</span>
              </div>
              <h2 className="mt-4 text-[2.25rem] md:text-[2.95rem] font-medium tracking-[-0.03em] text-[#1E2433]">
                {content.heading}
              </h2>
            </div>

            <button
              type="button"
              onClick={onViewAllNews}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#243f8a] hover:text-[#b65d32] transition-colors group self-start sm:self-end cursor-pointer"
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
                <div className="relative aspect-[16/11.5] rounded-2xl overflow-hidden bg-[#F4F6FA] border border-[#CCCCCC]/70 group-hover:border-[#8DA5D6] shadow-[0_14px_34px_-24px_rgba(30,36,51,0.3)] transition-colors">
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
                      className="inline-flex items-center px-3 py-1 rounded-full bg-[#243f8a]/[0.07] border border-[#8DA5D6]/40 text-[11.5px] font-semibold text-[#243f8a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-[18px] md:text-[19px] font-semibold leading-[1.4] text-[#1E2433] group-hover:text-[#243f8a] transition-colors flex-1">
                  {article.title}
                </h3>

                {/* Meta & Read Link */}
                <div className="mt-6 pt-4 border-t border-[#CCCCCC]/70 flex items-center justify-between gap-4 text-[12.5px]">
                  <div className="flex items-center gap-4 text-[#1E2433]/60 font-medium">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <span className="font-semibold text-[#243f8a] group-hover:text-[#b65d32] transition-colors">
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
