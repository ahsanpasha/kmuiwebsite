"use client";

import React, { useState } from "react";
import { Language, SITE_CONTENT } from "@/lib/site-data";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { PortfolioSection } from "./PortfolioSection";
import { TimelineAndStatsSection } from "./TimelineAndStatsSection";
import { ManagementSection } from "./ManagementSection";
import { NewsSection } from "./NewsSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { InfoModals, ModalState } from "./InfoModals";
import { SmoothScroll } from "./SmoothScroll";

export function HomeClient() {
  const [lang, setLang] = useState<Language>("en");
  const [modal, setModal] = useState<ModalState>({ type: "none" });

  const content = SITE_CONTENT[lang];

  const jumpToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E2433]">
      <SmoothScroll />
      <Navbar
        content={content.nav}
        lang={lang}
        onLanguageChange={setLang}
        onOpenModal={(type) => setModal({ type })}
      />

      <main className="flex-1">
        <HeroSection content={content.hero} />

        <AboutSection
          content={content.about}
          stats={content.stats.items}
          onDiscoverMore={() => setModal({ type: "about" })}
        />

        <PortfolioSection
          content={content.portfolio}
          onExploreCases={() =>
            setModal({ type: "cases", items: content.portfolio.items })
          }
        />

        <TimelineAndStatsSection
          timeline={content.timeline}
          stats={content.stats}
        />

        <ManagementSection content={content.team} />

        <NewsSection
          content={content.news}
          onReadArticle={(article) => setModal({ type: "article", article })}
          onViewAllNews={() =>
            setModal({ type: "news-all", articles: content.news.articles })
          }
        />

        <ContactSection
          content={content.contact}
          onOpenModal={(type) => setModal({ type })}
        />
      </main>

      <Footer
        footer={content.footer}
        nav={content.nav}
        onOpenModal={(type) => setModal({ type })}
      />

      <InfoModals
        modal={modal}
        lang={lang}
        onClose={() => setModal({ type: "none" })}
        onOpenArticle={(article) => setModal({ type: "article", article })}
        onJumpToContact={jumpToContact}
      />
    </div>
  );
}
