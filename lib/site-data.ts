export type Language = "en" | "ru";

export interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  description: string;
  sectorTag: string;
  keyMetric: string;
}

export interface TimelineEntry {
  year: number;
  headline: string;
  summary: string;
  investments: number;
}

export interface StatItem {
  id: string;
  prefix?: string;
  value: number;
  suffix?: string;
  formatComma?: boolean;
  label: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  qualifications: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  image: string;
  tags: string[];
  date: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export interface HeroHub {
  id: string;
  code: string;
  name: string;
  city: string;
  focus: string;
  metric: string;
  description: string;
  x: number;
  y: number;
}

export interface HeroQuickStat {
  value: string;
  label: string;
}

export interface SiteContent {
  nav: {
    about: string;
    portfolio: string;
    ventures: string;
    investors: string;
    news: string;
    career: string;
    contact: string;
    becomePartner: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
    scrollLabel: string;
    networkLabel: string;
    activeCorridorLabel: string;
    partnerSectorCta: string;
    pillarsLabel: string;
    pillars: string[];
    statements: { prefix: string; bold: string }[];
    quickStats: HeroQuickStat[];
    hubs: HeroHub[];
  };
  about: {
    badge: string;
    coreValuesLabel: string;
    coreValuesText: string;
    heading: string;
    description: string;
    discoverCta: string;
    standForHeading: string;
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionText: string;
  };
  portfolio: {
    badge: string;
    headingPart1: string;
    headingPart2: string;
    cta: string;
    items: PortfolioItem[];
  };
  timeline: {
    heading: string;
    investmentsLabel: string;
    entries: TimelineEntry[];
  };
  stats: {
    badge: string;
    heading: string;
    p1: string;
    p2: string;
    items: StatItem[];
  };
  team: {
    badge: string;
    heading: string;
    subtitle: string;
    experienceTitle: string;
    members: TeamMember[];
  };
  news: {
    badge: string;
    heading: string;
    viewAll: string;
    readArticle: string;
    articles: NewsArticle[];
  };
  contact: {
    badge: string;
    heading: string;
    partnerPrefix: string;
    partnerLink: string;
    careerPrefix: string;
    careerLink: string;
    formTitle: string;
    subjectPlaceholder: string;
    subjects: string[];
    fullName: string;
    phone: string;
    email: string;
    comments: string;
    send: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
    validationError: string;
  };
  footer: {
    navigationTitle: string;
    contactsTitle: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    addressValue: string;
    backToTop: string;
    privacyPolicy: string;
    companyLegal: string;
    rights: string;
  };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  en: {
    nav: {
      about: "About",
      portfolio: "Portfolio",
      ventures: "Ventures",
      investors: "Investors",
      news: "News & Events",
      career: "Career",
      contact: "Contact Us",
      becomePartner: "Become a partner",
    },
    hero: {
      eyebrow: "Global Conglomerate • PK • UK • US",
      titleLine1: "FROM VISION TO",
      titleLine2: "GLOBAL VENTURES",
      subtitle:
        "One vision of advancing Pakistan’s economic potential through global investment, entrepreneurship and export growth.",
      statements: [
        { prefix: "One", bold: "Conglomerate" },
        { prefix: "Different", bold: "Industries" },
        { prefix: "Diverse", bold: "Ventures" },
        { prefix: "International", bold: "Partnerships" },
      ],
      cta: "Become a partner",
      secondaryCta: "Explore ventures",
      scrollLabel: "Scroll to explore",
      networkLabel: "Global Footprint",
      activeCorridorLabel: "Active Market Hub",
      partnerSectorCta: "Partner with this hub",
      pillarsLabel: "Core Growth Pillars",
      pillars: [
        "Global E-Commerce",
        "Strategic Investments",
        "Brand Partnerships",
        "Hospitality & Workspaces",
      ],
      quickStats: [
        { value: "10+", label: "Diversified Projects" },
        { value: "6", label: "Global Offices" },
        { value: "100+", label: "Team Specialists" },
      ],
      hubs: [
        {
          id: "pk",
          code: "PK",
          name: "Pakistan",
          city: "Islamabad & Lahore",
          focus: "Operations, Talent & Digital Ventures",
          metric: "Core Operations Hub",
          description:
            "Driving operational execution, cross-border e-commerce engineering, and high-growth venture incubation across South Asia.",
          x: 242,
          y: 122,
        },
        {
          id: "uk",
          code: "UK",
          name: "United Kingdom",
          city: "London",
          focus: "European Trade & Brand Partnerships",
          metric: "Strategic Advisory Hub",
          description:
            "Connecting international consumer brands, institutional partnerships, and structured advisory across UK & European markets.",
          x: 158,
          y: 84,
        },
        {
          id: "us",
          code: "US",
          name: "United States",
          city: "New York & Delaware",
          focus: "Capital Deployment & E-Commerce Scale",
          metric: "North America Gateway",
          description:
            "Scaling digital commerce portfolios, franchise concepts, and strategic capital allocations across North American markets.",
          x: 84,
          y: 102,
        },
      ],
    },
    about: {
      badge: "About KMUI",
      coreValuesLabel: "CORE VALUES",
      coreValuesText:
        "Disciplined Execution, Integrity, Strategic Partnerships, Innovation, Sustainable Value",
      heading:
        "Building Global Ventures Through Strategic Partnerships and Disciplined Execution",
      description:
        "KM Ustawana International (KMUI) is a diversified business group with operations and interests across multiple industries and international markets. We build, manage, and grow businesses through strategic investments, partnerships, and disciplined execution. Our portfolio spans global e-commerce, hospitality, workspaces, digital ventures, and lifestyle businesses, supported by professional consultancy and investment management services. With a presence across Pakistan, the United Kingdom, and the United States, KMUI is focused on creating sustainable businesses, meaningful partnerships, and long-term value.",
      discoverCta: "Discover more about us",
      standForHeading: "What We Stand For",
      visionTitle: "Vision",
      visionText:
        "To become a globally recognized and influential diversified business group, building and leading successful enterprises across multiple industries through strategic investments, innovative ventures, and powerful partnerships. We aspire to expand our presence across international markets, shape new business opportunities, and create a lasting legacy of growth, excellence, and value.",
      missionTitle: "Mission",
      missionText:
        "Our mission is to identify, develop, invest in, and scale promising businesses across diverse sectors and international markets. Through strategic partnerships, joint ventures, professional expertise, and operational excellence, we are committed to building sustainable enterprises, delivering exceptional value to our stakeholders, and creating meaningful opportunities for long-term growth.",
    },
    portfolio: {
      badge: "Portfolio Snapshot",
      headingPart1: "Diversified ventures, disciplined capital,",
      headingPart2: "scaling businesses across global markets.",
      cta: "Explore our portfolio",
      items: [
        {
          id: "global-ecommerce",
          title: "Global E-Commerce",
          image: "/Images/portfolio-retail.jpg",
          sectorTag: "Digital Commerce",
          keyMetric: "PK • UK • US Markets",
          description:
            "Building and scaling high-growth cross-border e-commerce brands and digital retail operations across leading international marketplaces through supply chain agility, brand positioning, and performance execution.",
        },
        {
          id: "brand-partnerships",
          title: "Brand Partnerships",
          image: "/Images/portfolio-realestate.svg",
          sectorTag: "Joint Ventures",
          keyMetric: "Strategic Alliances",
          description:
            "Collaborating with visionary founders, operators, and consumer labels to co-develop market entry strategies, commercial distribution channels, and sustainable long-term brand equity.",
        },
        {
          id: "consultancy-services",
          title: "Consultancy Services",
          image: "/Images/portfolio-education.svg",
          sectorTag: "Advisory & Strategy",
          keyMetric: "Operational Excellence",
          description:
            "Delivering executive business advisory, corporate structuring, market intelligence, and operational transformation to help partner enterprises scale across competitive international markets.",
        },
        {
          id: "investment-management",
          title: "Investment Management",
          image: "/Images/portfolio-finance.svg",
          sectorTag: "Capital Stewardship",
          keyMetric: "Long-Term Value",
          description:
            "Deploying disciplined capital into scalable ventures with active portfolio governance, financial oversight, and strategic value creation across digital and real-economy businesses.",
        },
        {
          id: "restaurant-franchise",
          title: "Restaurant Franchise",
          image: "/Images/portfolio-hospitality.svg",
          sectorTag: "Hospitality & F&B",
          keyMetric: "Multi-Unit Growth",
          description:
            "Developing, operating, and scaling premier hospitality concepts and restaurant franchises built on operational consistency, culinary quality, and memorable guest experiences.",
        },
        {
          id: "international-expansion",
          title: "International Expansion",
          image: "/Images/portfolio-logistics.svg",
          sectorTag: "Cross-Border Scale",
          keyMetric: "6 Global Offices",
          description:
            "Connecting high-potential businesses across Pakistan, the United Kingdom, and the United States through international market entry, workspace ecosystems, and cross-border execution.",
        },
      ],
    },
    timeline: {
      heading: "KMUI Timeline",
      investmentsLabel: "Active Ventures",
      entries: [
        {
          year: 2016,
          headline: "Group Foundation",
          summary:
            "Established the foundational venture and consultancy framework with a focus on digital commerce and operational excellence.",
          investments: 2,
        },
        {
          year: 2018,
          headline: "E-Commerce & Digital Expansion",
          summary:
            "Scaled cross-border e-commerce brands and digital marketplace operations across international consumer segments.",
          investments: 4,
        },
        {
          year: 2020,
          headline: "Advisory & Investment Platform",
          summary:
            "Formalized professional consultancy and investment management services to back high-potential founders and joint ventures.",
          investments: 6,
        },
        {
          year: 2022,
          headline: "Hospitality & Workspace Ventures",
          summary:
            "Diversified into restaurant franchises, lifestyle concepts, and collaborative workspace operations.",
          investments: 8,
        },
        {
          year: 2024,
          headline: "Tri-Market Global Presence",
          summary:
            "Strengthened operational footprint across Pakistan, the United Kingdom, and the United States with 6 global offices.",
          investments: 10,
        },
        {
          year: 2026,
          headline: "Global Strategic Partnerships",
          summary:
            "Leading 10+ diversified projects with a 100+ person team delivering sustainable growth across international markets.",
          investments: 12,
        },
      ],
    },
    stats: {
      badge: "Statistics",
      heading: "KMUI In Numbers",
      p1: "Through strategic planning, disciplined execution, and enduring partnerships, KMUI has built and scaled ventures across global e-commerce, hospitality, workspaces, digital ventures, and lifestyle businesses.",
      p2: "With operations spanning Pakistan, the United Kingdom, and the United States, we continue to create sustainable enterprises and meaningful opportunities for long-term growth.",
      items: [
        {
          id: "projects",
          value: 10,
          suffix: "+",
          label: "Projects",
        },
        {
          id: "people",
          value: 100,
          suffix: "+",
          label: "People",
        },
        {
          id: "experience",
          value: 10,
          suffix: "+",
          label: "Years Experience",
        },
        {
          id: "offices",
          value: 6,
          label: "Global Offices",
        },
      ],
    },
    team: {
      badge: "Leadership",
      heading: "Management",
      subtitle:
        "KMUI is led by an experienced executive, investment, and operational leadership team across three continents",
      experienceTitle: "Experience and Qualifications:",
      members: [
        {
          id: "omar",
          name: "Executive Leadership",
          role: "Group Chief Executive Officer",
          image: "/Images/team-omar.jpg",
          qualifications: [
            "Leads group-wide corporate strategy, international expansion, and institutional partnerships across PK, UK, and US.",
            "Over 10+ years of experience building and scaling multi-sector ventures.",
            "Specializes in cross-border joint ventures, operational governance, and long-term value creation.",
          ],
        },
        {
          id: "shokhrukh",
          name: "Investment & Finance",
          role: "Managing Director, Investments",
          image: "/Images/team-shokhrukh.svg",
          qualifications: [
            "Directs KMUI investment management, capital allocation, and portfolio performance.",
            "Deep expertise in corporate finance, private ventures, and risk governance.",
            "Guides portfolio companies from early market traction to international scale.",
          ],
        },
        {
          id: "mohammed",
          name: "Global E-Commerce",
          role: "Director of Digital Ventures",
          image: "/Images/team-mohammed.svg",
          qualifications: [
            "Oversees global e-commerce brands, digital ventures, and multi-market marketplace operations.",
            "Leads supply chain partnerships and performance growth across UK and US consumer channels.",
            "Focuses on scalable brand building and technology-enabled commerce.",
          ],
        },
        {
          id: "nabi",
          name: "Brand Partnerships",
          role: "Head of Strategic Partnerships",
          image: "/Images/team-nabi.svg",
          qualifications: [
            "Structures commercial alliances, joint ventures, and international brand partnerships.",
            "Connects emerging regional brands with global distribution and expansion pathways.",
            "Advises partner founders on market positioning and sustainable scaling.",
          ],
        },
        {
          id: "nurbek",
          name: "Hospitality & Lifestyle",
          role: "Director of Hospitality & Franchises",
          image: "/Images/team-nurbek.svg",
          qualifications: [
            "Leads restaurant franchise development, hospitality operations, and workspace ventures.",
            "Drives unit economics, service excellence, and multi-site expansion standards.",
            "Builds resilient consumer-facing brands with strong local and global appeal.",
          ],
        },
        {
          id: "abror",
          name: "Consultancy & Governance",
          role: "Head of Advisory & Corporate Operations",
          image: "/Images/team-abror.svg",
          qualifications: [
            "Leads consultancy services, international regulatory structuring, and corporate governance.",
            "Supports cross-border expansion across 6 global offices in PK, UK, and US.",
            "Ensures disciplined execution and stakeholder alignment across every project.",
          ],
        },
      ],
    },
    news: {
      badge: "Stay informed about our ventures",
      heading: "News & Insights",
      viewAll: "View all news",
      readArticle: "Read the article",
      articles: [
        {
          id: "global-ecommerce-scale",
          title:
            "KMUI Accelerates Global E-Commerce & Brand Partnerships Across UK and US Markets",
          image: "/Images/news-logistics.jpg",
          tags: ["Global E-Commerce", "International Expansion"],
          date: "2026",
          readTime: "4 min. read",
          excerpt:
            "Expanding cross-border digital commerce infrastructure and strategic brand alliances across six international offices.",
          body: [
            "KM Ustawana International (KMUI) continues to expand its global e-commerce and brand partnership portfolio across the United Kingdom and the United States, backed by operational hubs in Pakistan.",
            "Through disciplined execution, integrated supply chains, and performance-driven digital strategy, KMUI enables consumer brands and digital ventures to scale efficiently into international markets.",
            "The group's multi-market infrastructure supports both wholly owned ventures and strategic joint-venture partners seeking durable cross-border growth.",
          ],
        },
        {
          id: "consultancy-investment",
          title:
            "Integrated Consultancy & Investment Management for High-Growth Enterprises",
          image: "/Images/news-finance.jpg",
          tags: ["Consultancy", "Investment Management"],
          date: "2026",
          readTime: "4 min. read",
          excerpt:
            "Combining strategic capital with hands-on operational advisory to build sustainable, multi-industry businesses.",
          body: [
            "KMUI's dual capability in professional consultancy services and investment management gives partner businesses both strategic capital and execution discipline.",
            "From corporate structuring and international market entry to financial governance and talent scaling, our 100+ person organization partners closely with founders and operators.",
            "This integrated model underpins KMUI's track record across more than 10 active projects and 10+ years of multi-market experience.",
          ],
        },
        {
          id: "hospitality-workspaces",
          title: "Expanding Hospitality, Restaurant Franchises & Workspace Ecosystems",
          image: "/Images/news-report.svg",
          tags: ["Hospitality", "Lifestyle"],
          date: "2026",
          readTime: "3 min. read",
          excerpt:
            "Building resilient lifestyle and hospitality destinations designed for modern urban communities.",
          body: [
            "Alongside digital ventures, KMUI actively invests in real-economy sectors including restaurant franchises, hospitality, and modern workspaces.",
            "Each venture is built around operational excellence, strong unit economics, and long-term brand value for customers and stakeholders alike.",
            "KMUI remains committed to identifying promising sectors where strategic partnerships and disciplined management create lasting impact.",
          ],
        },
      ],
    },
    contact: {
      badge: "Contact Us",
      heading: "Let's Build Sustainable Value Together",
      partnerPrefix: "For strategic investments & joint ventures: Visit our",
      partnerLink: "Become a partner",
      careerPrefix: "For career opportunities across our offices: Visit our",
      careerLink: "Career page",
      formTitle: "Please fill out the form.",
      subjectPlaceholder: "Choose subject",
      subjects: [
        "Brand Partnerships & Joint Ventures",
        "Investment Management Inquiry",
        "Consultancy Services",
        "Global E-Commerce & Expansion",
        "Restaurant Franchise & Hospitality",
        "Career Opportunities",
      ],
      fullName: "Full name",
      phone: "Phone",
      email: "E-mail",
      comments: "Comments",
      send: "Send",
      successTitle: "Inquiry Received",
      successMessage:
        "Thank you for reaching out to KM Ustawana International (KMUI). Our team will review your inquiry and respond shortly.",
      sendAnother: "Send another message",
      validationError: "Please fill in your name, email, and select a subject.",
    },
    footer: {
      navigationTitle: "Navigation",
      contactsTitle: "Contacts",
      phoneLabel: "Global Presence:",
      emailLabel: "Email:",
      addressLabel: "Headquarters & Offices:",
      addressValue:
        "6 Global Offices across Pakistan, United Kingdom, and United States",
      backToTop: "Back to top",
      privacyPolicy: "Privacy Policy",
      companyLegal: "KM Ustawana International (KMUI)",
      rights: "© 2026 All Rights Reserved.",
    },
  },
  ru: {
    nav: {
      about: "О группе",
      portfolio: "Портфель",
      ventures: "Проекты",
      investors: "Инвесторам",
      news: "Новости и события",
      career: "Карьера",
      contact: "Связаться с нами",
      becomePartner: "Стать партнером",
    },
    hero: {
      eyebrow: "Международный конгломерат • PK • UK • US",
      titleLine1: "ОТ ВИДЕНИЯ К",
      titleLine2: "ГЛОБАЛЬНЫМ ПРОЕКТАМ",
      subtitle:
        "Единое видение раскрытия экономического потенциала Пакистана через глобальные инвестиции, предпринимательство и рост экспорта.",
      statements: [
        { prefix: "Один", bold: "Конгломерат" },
        { prefix: "Разные", bold: "Отрасли" },
        { prefix: "Многопрофильные", bold: "Проекты" },
        { prefix: "Международные", bold: "Партнерства" },
      ],
      cta: "Стать партнером",
      secondaryCta: "Изучить проекты",
      scrollLabel: "Листайте вниз",
      networkLabel: "Глобальное присутствие",
      activeCorridorLabel: "Активный деловой центр",
      partnerSectorCta: "Партнерство в регионе",
      pillarsLabel: "Ключевые направления",
      pillars: [
        "Глобальный E-Commerce",
        "Стратегические инвестиции",
        "Бренд-партнерства",
        "Гостеприимство и коворкинги",
      ],
      quickStats: [
        { value: "10+", label: "Диверсифицированных проектов" },
        { value: "6", label: "Офисов в мире" },
        { value: "100+", label: "Специалистов в команде" },
      ],
      hubs: [
        {
          id: "pk",
          code: "PK",
          name: "Пакистан",
          city: "Исламабад и Лахор",
          focus: "Операции, таланты и цифровые проекты",
          metric: "Операционный центр",
          description:
            "Обеспечение операционного исполнения, трансграничной электронной коммерции и запуска перспективных проектов в Южной Азии.",
          x: 242,
          y: 122,
        },
        {
          id: "uk",
          code: "UK",
          name: "Великобритания",
          city: "Лондон",
          focus: "Европейская торговля и партнерства",
          metric: "Центр стратегического консалтинга",
          description:
            "Развитие международных брендов, институциональных альянсов и корпоративного структурирования на рынках Великобритании и Европы.",
          x: 158,
          y: 84,
        },
        {
          id: "us",
          code: "US",
          name: "США",
          city: "Нью-Йорк и Делавэр",
          focus: "Инвестиции и масштабирование E-Commerce",
          metric: "Рынок Северной Америки",
          description:
            "Масштабирование цифровой коммерции, франчайзинговых концепций и стратегических инвестиций на рынке Северной Америки.",
          x: 84,
          y: 102,
        },
      ],
    },
    about: {
      badge: "О компании KMUI",
      coreValuesLabel: "КЛЮЧЕВЫЕ ЦЕННОСТИ",
      coreValuesText:
        "Дисциплина исполнения, Честность, Стратегическое партнерство, Инновации, Устойчивая ценность",
      heading:
        "Создаем глобальный бизнес через стратегические партнерства и дисциплину исполнения",
      description:
        "KM Ustawana International (KMUI) — диверсифицированная бизнес-группа с операциями и интересами в различных отраслях и на международных рынках. Мы создаем, управляем и развиваем компании через стратегические инвестиции, партнерства и дисциплинированное исполнение. Наш портфель охватывает глобальную электронную коммерцию, гостеприимство, рабочие пространства, цифровые проекты и лайфстайл-бизнесы при поддержке профессионального консалтинга и управления инвестициями. Имея присутствие в Пакистане, Великобритании и США, KMUI сосредоточена на создании устойчивых компаний, прочных партнерств и долгосрочной ценности.",
      discoverCta: "Узнать больше о нас",
      standForHeading: "Наши принципы",
      visionTitle: "Видение",
      visionText:
        "Стать всемирно признанной и влиятельной диверсифицированной бизнес-группой, создающей и развивающей успешные предприятия в различных отраслях через стратегические инвестиции, инновационные проекты и сильные партнерства. Мы стремимся расширять присутствие на международных рынках, формировать новые деловые возможности и создавать прочное наследие роста, совершенства и ценности.",
      missionTitle: "Миссия",
      missionText:
        "Наша миссия — выявлять, развивать, инвестировать и масштабировать перспективные компании в различных секторах и на международных рынках. Благодаря стратегическим партнерствам, совместным предприятиям, профессиональной экспертизе и операционному совершенству мы создаем устойчивые компании, обеспечиваем высокую ценность для стейкхолдеров и открываем возможности для долгосрочного роста.",
    },
    portfolio: {
      badge: "Обзор портфеля",
      headingPart1: "Диверсифицированные проекты, устойчивый капитал,",
      headingPart2: "масштабирование бизнеса на глобальных рынках.",
      cta: "Изучить портфель",
      items: [
        {
          id: "global-ecommerce",
          title: "Глобальный E-Commerce",
          image: "/Images/portfolio-retail.jpg",
          sectorTag: "Цифровая коммерция",
          keyMetric: "Рынки PK • UK • US",
          description:
            "Создание и масштабирование международных брендов электронной коммерции и цифровой розничной торговли с опорой на гибкие цепочки поставок и эффективное позиционирование.",
        },
        {
          id: "brand-partnerships",
          title: "Бренд-партнерства",
          image: "/Images/portfolio-realestate.svg",
          sectorTag: "Совместные предприятия",
          keyMetric: "Стратегические альянсы",
          description:
            "Сотрудничество с основателями, операторами и потребительскими брендами для совместного выхода на рынки, развития дистрибуции и долгосрочного роста стоимости бренда.",
        },
        {
          id: "consultancy-services",
          title: "Консалтинговые услуги",
          image: "/Images/portfolio-education.svg",
          sectorTag: "Стратегия и консалтинг",
          keyMetric: "Операционное совершенство",
          description:
            "Управленческий консалтинг, корпоративное структурирование, рыночная аналитика и операционная трансформация для масштабирования компаний на международных рынках.",
        },
        {
          id: "investment-management",
          title: "Управление инвестициями",
          image: "/Images/portfolio-finance.svg",
          sectorTag: "Управление капиталом",
          keyMetric: "Долгосрочная ценность",
          description:
            "Дисциплинированное размещение капитала в масштабируемых проектах с активным корпоративным управлением и финансовым контролем.",
        },
        {
          id: "restaurant-franchise",
          title: "Ресторанные франшизы",
          image: "/Images/portfolio-hospitality.svg",
          sectorTag: "Гостеприимство и F&B",
          keyMetric: "Развитие сети",
          description:
            "Запуск, управление и масштабирование ресторанных франшиз и концепций гостеприимства с высокими стандартами сервиса и сильной экономикой точек.",
        },
        {
          id: "international-expansion",
          title: "Международная экспансия",
          image: "/Images/portfolio-logistics.svg",
          sectorTag: "Глобальный рост",
          keyMetric: "6 офисов в мире",
          description:
            "Объединение рынков Пакистана, Великобритании и США через выход на новые рынки, инфраструктуру рабочих пространств и трансграничное развитие бизнеса.",
        },
      ],
    },
    timeline: {
      heading: "История KMUI",
      investmentsLabel: "Активные проекты",
      entries: [
        {
          year: 2016,
          headline: "Основание группы",
          summary:
            "Создание базовой платформы для развития проектов, консалтинга и цифровой коммерции.",
          investments: 2,
        },
        {
          year: 2018,
          headline: "Рост E-Commerce",
          summary:
            "Масштабирование трансграничных брендов электронной коммерции и маркетплейсов.",
          investments: 4,
        },
        {
          year: 2020,
          headline: "Консалтинг и инвестиции",
          summary:
            "Развитие профессионального консалтинга и управления инвестициями для совместных предприятий.",
          investments: 6,
        },
        {
          year: 2022,
          headline: "Гостеприимство и рабочие пространства",
          summary:
            "Диверсификация в ресторанные франшизы, лайфстайл-проекты и современные коворкинги.",
          investments: 8,
        },
        {
          year: 2024,
          headline: "Присутствие в трех странах",
          summary:
            "Укрепление позиций в Пакистане, Великобритании и США с сетью из 6 международных офисов.",
          investments: 10,
        },
        {
          year: 2026,
          headline: "Глобальные партнерства",
          summary:
            "Более 10 диверсифицированных проектов и команда из 100+ специалистов по всему миру.",
          investments: 12,
        },
      ],
    },
    stats: {
      badge: "Статистика",
      heading: "KMUI в цифрах",
      p1: "Благодаря стратегическому планированию, дисциплинированному исполнению и прочным партнерствам KMUI развивает успешные проекты в сфере электронной коммерции, гостеприимства, рабочих пространств и цифровых сервисов.",
      p2: "С присутствием в Пакистане, Великобритании и США мы продолжаем создавать устойчивые предприятия и возможности для долгосрочного роста.",
      items: [
        {
          id: "projects",
          value: 10,
          suffix: "+",
          label: "Проектов",
        },
        {
          id: "people",
          value: 100,
          suffix: "+",
          label: "Специалистов",
        },
        {
          id: "experience",
          value: 10,
          suffix: "+",
          label: "Лет опыта",
        },
        {
          id: "offices",
          value: 6,
          label: "Офисов в мире",
        },
      ],
    },
    team: {
      badge: "Руководство",
      heading: "Менеджмент",
      subtitle:
        "Группу KMUI возглавляет опытная команда руководителей, инвестиционных директоров и операционных экспертов",
      experienceTitle: "Опыт и компетенции:",
      members: [
        {
          id: "omar",
          name: "Исполнительное руководство",
          role: "Генеральный директор группы",
          image: "/Images/team-omar.jpg",
          qualifications: [
            "Определяет стратегию группы, международную экспансию и ключевые партнерства в PK, UK и US.",
            "Более 10 лет опыта в создании и масштабировании многоотраслевого бизнеса.",
            "Специализация на совместных предприятиях и долгосрочном создании стоимости.",
          ],
        },
        {
          id: "shokhrukh",
          name: "Инвестиции и финансы",
          role: "Управляющий директор по инвестициям",
          image: "/Images/team-shokhrukh.svg",
          qualifications: [
            "Руководит управлением инвестициями, распределением капитала и эффективностью портфеля.",
            "Глубокая экспертиза в корпоративных финансах и управлении рисками.",
            "Сопровождает портфельные компании на пути к международному росту.",
          ],
        },
        {
          id: "mohammed",
          name: "Глобальный E-Commerce",
          role: "Директор цифровых проектов",
          image: "/Images/team-mohammed.svg",
          qualifications: [
            "Курирует глобальные бренды электронной коммерции и цифровые направления.",
            "Развивает каналы продаж и цепочки поставок на рынках Великобритании и США.",
            "Фокус на масштабируемом развитии брендов и цифровых технологиях.",
          ],
        },
        {
          id: "nabi",
          name: "Бренд-партнерства",
          role: "Руководитель стратегических партнерств",
          image: "/Images/team-nabi.svg",
          qualifications: [
            "Структурирует коммерческие альянсы, совместные предприятия и международные бренд-партнерства.",
            "Помогает перспективным брендам выходить на глобальные каналы дистрибуции.",
            "Консультирует партнеров по позиционированию и устойчивому масштабированию.",
          ],
        },
        {
          id: "nurbek",
          name: "Гостеприимство и лайфстайл",
          role: "Директор по франшизам и гостеприимству",
          image: "/Images/team-nurbek.svg",
          qualifications: [
            "Развивает ресторанные франшизы, отельные проекты и современные рабочие пространства.",
            "Обеспечивает высокие стандарты сервиса и устойчивую юнит-экономику.",
            "Создает сильные потребительские бренды для локальных и международных рынков.",
          ],
        },
        {
          id: "abror",
          name: "Консалтинг и управление",
          role: "Руководитель консалтинга и операций",
          image: "/Images/team-abror.svg",
          qualifications: [
            "Курирует консалтинговые услуги, международное структурирование и корпоративное управление.",
            "Координирует трансграничные операции в 6 глобальных офисах.",
            "Обеспечивает дисциплину исполнения по каждому проекту группы.",
          ],
        },
      ],
    },
    news: {
      badge: "Будьте в курсе наших проектов",
      heading: "Новости и аналитика",
      viewAll: "Все новости",
      readArticle: "Читать статью",
      articles: [
        {
          id: "global-ecommerce-scale",
          title:
            "KMUI ускоряет развитие глобального E-Commerce и бренд-партнерств в UK и США",
          image: "/Images/news-logistics.jpg",
          tags: ["Глобальный E-Commerce", "Международная экспансия"],
          date: "2026",
          readTime: "4 мин. чтения",
          excerpt:
            "Расширение трансграничной цифровой торговли и стратегических альянсов через шесть международных офисов.",
          body: [
            "KM Ustawana International (KMUI) продолжает расширять портфель электронной коммерции и бренд-партнерств в Великобритании и США при поддержке операционных центров в Пакистане.",
            "Благодаря дисциплинированному исполнению и интегрированной логистике группа помогает брендам уверенно выходить на международные рынки.",
            "Инфраструктура KMUI поддерживает как собственные проекты, так и совместные предприятия с партнерами.",
          ],
        },
        {
          id: "consultancy-investment",
          title:
            "Интегрированный консалтинг и управление инвестициями для растущего бизнеса",
          image: "/Images/news-finance.jpg",
          tags: ["Консалтинг", "Инвестиции"],
          date: "2026",
          readTime: "4 мин. чтения",
          excerpt:
            "Объединение стратегического капитала и практической экспертизы для создания устойчивых компаний.",
          body: [
            "Сочетание консалтинговых услуг и управления инвестициями дает партнерам KMUI одновременно капитал и сильную операционную поддержку.",
            "Команда из более чем 100 специалистов сопровождает проекты от структурирования до международного масштабирования.",
            "Эта модель лежит в основе более чем 10 проектов группы за 10+ лет работы.",
          ],
        },
        {
          id: "hospitality-workspaces",
          title: "Развитие ресторанных франшиз, гостеприимства и рабочих пространств",
          image: "/Images/news-report.svg",
          tags: ["Гостеприимство", "Лайфстайл"],
          date: "2026",
          readTime: "3 мин. чтения",
          excerpt:
            "Создание современных сервисных и лайфстайл-проектов для динамичных городских сообществ.",
          body: [
            "Наряду с цифровыми направлениями KMUI активно развивает проекты в сфере ресторанных франшиз, гостеприимства и современных офисных пространств.",
            "Каждый проект строится на операционном совершенстве и долгосрочной ценности для клиентов и партнеров.",
            "KMUI продолжает открывать новые возможности для роста на международных рынках.",
          ],
        },
      ],
    },
    contact: {
      badge: "Связаться с нами",
      heading: "Создадим устойчивую ценность вместе",
      partnerPrefix: "По вопросам инвестиций и партнерства: перейдите в раздел",
      partnerLink: "Стать партнером",
      careerPrefix: "По вопросам карьеры в наших офисах: перейдите в раздел",
      careerLink: "Карьера",
      formTitle: "Пожалуйста, заполните форму.",
      subjectPlaceholder: "Выберите тему",
      subjects: [
        "Бренд-партнерства и совместные проекты",
        "Управление инвестициями",
        "Консалтинговые услуги",
        "Глобальный E-Commerce и экспансия",
        "Ресторанные франшизы и гостеприимство",
        "Карьера в компании",
      ],
      fullName: "Полное имя",
      phone: "Телефон",
      email: "E-mail",
      comments: "Комментарий",
      send: "Отправить",
      successTitle: "Заявка получена",
      successMessage:
        "Благодарим за обращение в KM Ustawana International (KMUI). Наша команда свяжется с вами в ближайшее время.",
      sendAnother: "Отправить еще сообщение",
      validationError: "Пожалуйста, укажите имя, e-mail и выберите тему.",
    },
    footer: {
      navigationTitle: "Навигация",
      contactsTitle: "Контакты",
      phoneLabel: "Присутствие:",
      emailLabel: "Email:",
      addressLabel: "Офисы:",
      addressValue:
        "6 глобальных офисов в Пакистане, Великобритании и США",
      backToTop: "Наверх",
      privacyPolicy: "Политика конфиденциальности",
      companyLegal: "KM Ustawana International (KMUI)",
      rights: "© 2026 Все права защищены.",
    },
  },
};
