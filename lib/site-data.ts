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

export interface SiteContent {
  nav: {
    about: string;
    portfolio: string;
    news: string;
    career: string;
    contact: string;
    becomePartner: string;
  };
  hero: {
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    cta: string;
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
      portfolio: "Investment portfolios",
      news: "News",
      career: "Career",
      contact: "Contact",
      becomePartner: "Become a partner",
    },
    hero: {
      titleLine1: "Uzbek-Oman",
      titleLine2: "Investment Company",
      subtitle:
        "Welcome to Uzbek-Oman Investment Company - a trusted partner in fostering economic growth and strengthening business ties between Uzbekistan and Oman.",
      cta: "Become a partner",
    },
    about: {
      badge: "About UzOman",
      coreValuesLabel: "CORE VALUES",
      coreValuesText:
        "Excellence, Integrity, Teamwork, Innovation, Dedication",
      heading:
        "We Build the Future Through Innovation and Strategic Investments",
      description:
        "Established in 2010 as a partnership between Uzbekistan Fund for Reconstruction & Development (UFRD) and Oman Investment Authority (OIA). Committed capital: US $300 million, managing over US $200 million in assets. Among the first foreign direct investors in Uzbekistan, adhering to top governance standards.",
      discoverCta: "Discover more about us",
      standForHeading: "What We Stand For",
      visionTitle: "Vision",
      visionText:
        "Be the leading contributor to the investment climate of Uzbekistan by fostering sustainable growth, attracting strategic investments, and supporting key industries that drive economic development and innovation.",
      missionTitle: "Mission",
      missionText:
        "Achieving long-term capital growth and delivering value to our stakeholders, while contributing to the development of the economy and playing a key role in strengthening the relationship between two economies.",
    },
    portfolio: {
      badge: "Portfolio Snapshot",
      headingPart1: "Diverse portfolio, strong finances,",
      headingPart2: "reinvesting dividends for growth.",
      cta: "Explore our cases",
      items: [
        {
          id: "retail",
          title: "Retail/Shopping Mall",
          image: "/Images/portfolio-retail.jpg",
          sectorTag: "Consumer & Commercial",
          keyMetric: "Flagship Urban Footprint",
          description:
            "UzOman develops and invests in modern retail destinations and mixed-use commercial hubs across Tashkent, bringing international retail standards, architectural quality, and thriving urban footfall to Uzbekistan's growing consumer market.",
        },
        {
          id: "realestate",
          title: "Real Estate /\nBusiness Centre",
          image: "/Images/portfolio-realestate.svg",
          sectorTag: "Grade-A Commercial",
          keyMetric: "Prime Business Districts",
          description:
            "Investing in Grade-A office developments and landmark business centres designed for multinational corporations, financial institutions, and high-growth enterprises seeking premier infrastructure in Central Asia.",
        },
        {
          id: "logistics",
          title: "Universal Logistics Services",
          image: "/Images/portfolio-logistics.svg",
          sectorTag: "Trade & Infrastructure",
          keyMetric: "26% Market Share",
          description:
            "UzOman's corporate strategy is closely aligned with the government's vision of enhancing logistics infrastructure and regional connectivity. With Tashkent's largest and newest container terminal, UzOman holds strong positioning to participate in above-market expansion in the logistics sector in the country. This includes Universal Logistics Services and the Chuqursoy Logistics Center, which collectively account for 26% of the market.",
        },
        {
          id: "hospitality",
          title: "Hospitality",
          image: "/Images/portfolio-hospitality.svg",
          sectorTag: "Tourism & Service",
          keyMetric: "International Standards",
          description:
            "Supporting Uzbekistan's surging tourism and business travel ecosystem through strategic equity stakes in premium hotels and hospitality operators, elevating service excellence and regional hospitality capacity.",
        },
        {
          id: "financial",
          title: "Financial Services",
          image: "/Images/portfolio-finance.svg",
          sectorTag: "Banking & Leasing",
          keyMetric: "SME & Corporate Access",
          description:
            "Expanding access to institutional capital, equipment leasing, and corporate financial solutions through strategic investments in leading Uzbek financial institutions such as Uzbek Leasing International.",
        },
        {
          id: "education",
          title: "Education",
          image: "/Images/portfolio-education.svg",
          sectorTag: "Human Capital",
          keyMetric: "Future Workforce",
          description:
            "Backing forward-looking private education and specialized training platforms that empower Uzbekistan's young demographic with globally competitive academic credentials and leadership skills.",
        },
      ],
    },
    timeline: {
      heading: "UzOman Timeline",
      investmentsLabel: "Investments",
      entries: [
        {
          year: 2010,
          headline: "Foundation & Bilateral Mandate",
          summary:
            "Established jointly by UFRD and Oman Investment Authority with US $300M committed capital.",
          investments: 1,
        },
        {
          year: 2012,
          headline: "Initial Institutional Deployment",
          summary:
            "First wave of foundational private equity transactions across commercial infrastructure.",
          investments: 2,
        },
        {
          year: 2014,
          headline: "The second round of investment.",
          summary: "The second round of investment.",
          investments: 2,
        },
        {
          year: 2015,
          headline: "The second round of investment.",
          summary: "The second round of investment.",
          investments: 4,
        },
        {
          year: 2016,
          headline: "Financial & Leasing Expansion",
          summary:
            "Strategic expansion into corporate finance, leasing, and Grade-A real estate assets.",
          investments: 6,
        },
        {
          year: 2017,
          headline: "Logistics & Connectivity Growth",
          summary:
            "Major investments strengthening Tashkent intermodal freight and container terminal capacity.",
          investments: 8,
        },
        {
          year: 2018,
          headline: "Portfolio Diversification Milestone",
          summary:
            "Expanded footprint into education, hospitality, and modern retail developments.",
          investments: 10,
        },
        {
          year: 2019,
          headline: "Sustained Dividend Reinvestment",
          summary:
            "Scaled active portfolio to 13 companies with disciplined governance and value creation.",
          investments: 13,
        },
      ],
    },
    stats: {
      badge: "Statistics",
      heading: "UzOman In Numbers",
      p1: "Through strategic planning, dedication, and strong partnerships, we have successfully implemented numerous high-impact projects that contribute to economic development and long-term value creation. Our track record demonstrates our ability to identify and capitalize on promising opportunities, ensuring sustainable growth and financial stability.",
      p2: "We continue to expand our reach and drive sustainable development through strategic investments and innovation.",
      items: [
        {
          id: "nav",
          prefix: "US$ ",
          value: 270,
          suffix: " M",
          label: "Net Asset Value (NAV)",
        },
        {
          id: "employees",
          prefix: "+",
          value: 2000,
          formatComma: true,
          label: "Employees In Our Group",
        },
        {
          id: "portfolio",
          value: 13,
          label: "Portfolio Companies",
        },
        {
          id: "exited",
          value: 11,
          label: "Exited Investment Companies",
        },
        {
          id: "sectors",
          value: 6,
          label: "Sectors Covered",
        },
      ],
    },
    team: {
      badge: "Team",
      heading: "Management",
      subtitle:
        "UzOman is led by a strong and highly experienced Management and Investment Team",
      experienceTitle: "Experience and Qualifications:",
      members: [
        {
          id: "omar",
          name: "Omar Bahrani",
          role: "General Director",
          image: "/Images/team-omar.jpg",
          qualifications: [
            "Chief Executive Officer at UzOman since 2020.",
            "Over 18 years of experience in M&A, transactions and legal advisory.",
            "Holds a Bachelor of Law (LLB) from the University of Hull, Legal Practice Course (LPC) from the University of Law, Manchester, UK.",
          ],
        },
        {
          id: "shokhrukh",
          name: "Shokhrukh Nigmanov",
          role: "Finance Director",
          image: "/Images/team-shokhrukh.svg",
          qualifications: [
            "Finance Director at UzOman since 2015.",
            "Over 20+ years of experience in corporate finance and auditing teams.",
            "Holds a Master's degree in Financial Management and Audit, Tashkent State Technical University.",
          ],
        },
        {
          id: "mohammed",
          name: "Mohammed Al Abri",
          role: "Investment Director, CIO",
          image: "/Images/team-mohammed.svg",
          qualifications: [
            "Leads investment origination, portfolio strategy, and capital allocation across Central Asia.",
            "Over 15 years of institutional private equity and sovereign wealth advisory experience.",
            "Holds an MBA in Finance and international executive credentials in strategic valuation.",
          ],
        },
        {
          id: "nabi",
          name: "Nabi Tagiev",
          role: "Associate Investment Director",
          image: "/Images/team-nabi.svg",
          qualifications: [
            "Specializes in deal structuring, due diligence, and post-investment value creation.",
            "Extensive track record across logistics, real estate, and financial services transactions.",
            "Holds advanced degrees in Economics and Corporate Finance with CFA program training.",
          ],
        },
        {
          id: "nurbek",
          name: "Nurbek Danishev",
          role: "Investment & Portfolio Senior Manager",
          image: "/Images/team-nurbek.svg",
          qualifications: [
            "Oversees active portfolio monitoring, KPI governance, and operational growth initiatives.",
            "More than 12 years in investment banking, financial modeling, and asset management.",
            "Graduated in International Economics and Quantitative Finance.",
          ],
        },
        {
          id: "abror",
          name: "Abror Sharustamov",
          role: "Senior Legal Manager",
          image: "/Images/team-abror.svg",
          qualifications: [
            "Directs corporate governance, cross-border structuring, and regulatory compliance.",
            "Over 10 years advising sovereign and institutional investors in Uzbekistan.",
            "Master of Laws (LLM) in International Business Law.",
          ],
        },
      ],
    },
    news: {
      badge: "Stay informed about our events",
      heading: "News",
      viewAll: "View all news",
      readArticle: "Read the article",
      articles: [
        {
          id: "highway-logistics",
          title:
            "UzOman Expands Logistics Portfolio to Support Uzbekistan's Economic Growth",
          image: "/Images/news-logistics.jpg",
          tags: ["Uzbekistan Economy", "Logistics Investment"],
          date: "23.08.2024",
          readTime: "5 min. read",
          excerpt:
            "Strategic expansion across intermodal container terminals and customs-bonded warehousing bolsters Central Asian trade corridors.",
          body: [
            "Uzbek-Oman Investment Company (UzOman) has announced a landmark expansion of its logistics infrastructure platform, reinforcing its long-term commitment to modernizing Uzbekistan's trade and freight corridors.",
            "Through its flagship investments in Universal Logistics Services and the Chuqursoy Logistics Center, the portfolio now handles roughly 26% of Tashkent's containerized freight throughput, offering cold-chain storage, automated rail sidings, and streamlined customs clearance.",
            "The expansion aligns closely with national industrial strategy, reducing transit friction for exporters and attracting regional distribution partners across Central Asia and the GCC.",
          ],
        },
        {
          id: "uzbekleasing",
          title:
            "Subscription to the right issue of Uzbekleasing International JSC",
          image: "/Images/news-finance.jpg",
          tags: ["Investor Relations"],
          date: "18.08.2024",
          readTime: "5 min. read",
          excerpt:
            "Continued capital backing strengthens SME equipment financing and industrial modernization across key regions.",
          body: [
            "UzOman has completed its participation in the rights issue of Uzbekleasing International JSC, underscoring our confidence in the company's resilient balance sheet and market-leading position in equipment leasing.",
            "Proceeds from the capital increase will directly finance manufacturing machinery, agricultural technology, and commercial transport fleets for small and medium-sized enterprises across Uzbekistan.",
            "Since entering the shareholder structure, UzOman has worked alongside management to institute international risk governance and expand institutional funding lines.",
          ],
        },
        {
          id: "annual-report-2022",
          title: "UzOman 2022 Highlights",
          image: "/Images/news-report.svg",
          tags: ["Report"],
          date: "23.08.2024",
          readTime: "3 min. read",
          excerpt:
            "Reviewing resilient NAV expansion, dividend reinvestment milestones, and governance enhancements across 13 portfolio companies.",
          body: [
            "Our Annual Highlights report details a year of disciplined capital stewardship, with Net Asset Value reaching US $270 million and group-wide employment surpassing 2,000 specialists across six strategic sectors.",
            "Strong operational cash flows enabled continued dividend reinvestment into high-growth logistics, commercial real estate, and financial services ventures while maintaining zero leverage at the holding level.",
            "Looking ahead, UzOman remains focused on sustainable private-sector partnerships that bridge institutional capital from Oman with transformative opportunities in Uzbekistan.",
          ],
        },
      ],
    },
    contact: {
      badge: "Contact Us",
      heading: "Let's Build strong future together",
      partnerPrefix: "For investor relations information: Please visit our",
      partnerLink: "Become partner page",
      careerPrefix: "For career opportunities: please visit our",
      careerLink: "Career page",
      formTitle: "Please fill out the form.",
      subjectPlaceholder: "Choose subject",
      subjects: [
        "Partnership & Co-Investment",
        "Investment Proposal",
        "Investor Relations",
        "Career Opportunities",
        "Media & General Inquiry",
      ],
      fullName: "Full name",
      phone: "Phone",
      email: "E-mail",
      comments: "Comments",
      send: "Send",
      successTitle: "Inquiry Received",
      successMessage:
        "Thank you for reaching out to Uzbek-Oman Investment Company. Our investment team will review your message and respond shortly.",
      sendAnother: "Send another message",
      validationError: "Please fill in your name, email, and select a subject.",
    },
    footer: {
      navigationTitle: "Navigation",
      contactsTitle: "Contacts",
      phoneLabel: "Phone:",
      emailLabel: "Email:",
      addressLabel: "Address:",
      addressValue: "95A, Amir Timur Ave, UzOman Tower, Tashkent, 100084",
      backToTop: "Back to top",
      privacyPolicy: "Privacy Policy",
      companyLegal: "Uzbek-Oman Investment Company LLC",
      rights: "© 2024 All Rights Reserved.",
    },
  },
  ru: {
    nav: {
      about: "О компании",
      portfolio: "Инвестиционный портфель",
      news: "Новости",
      career: "Карьера",
      contact: "Контакты",
      becomePartner: "Стать партнером",
    },
    hero: {
      titleLine1: "Узбекско-Оманская",
      titleLine2: "Инвестиционная Компания",
      subtitle:
        "Добро пожаловать в Узбекско-Оманскую Инвестиционную Компанию — надежного партнера в содействии экономическому росту и укреплении деловых связей между Узбекистаном и Оманом.",
      cta: "Стать партнером",
    },
    about: {
      badge: "О компании UzOman",
      coreValuesLabel: "КЛЮЧЕВЫЕ ЦЕННОСТИ",
      coreValuesText:
        "Совершенство, Честность, Командная работа, Инновации, Преданность делу",
      heading:
        "Мы строим будущее через инновации и стратегические инвестиции",
      description:
        "Основана в 2010 году как партнерство между Фондом реконструкции и развития Республики Узбекистан (ФРРУ) и Инвестиционным управлением Омана (OIA). Заявленный капитал: 300 млн долларов США, под управлением более 200 млн долларов США. Один из первых прямых иностранных инвесторов в Узбекистане.",
      discoverCta: "Узнать больше о нас",
      standForHeading: "Наши принципы",
      visionTitle: "Видение",
      visionText:
        "Быть ведущим участником формирования инвестиционного климата Узбекистана, способствуя устойчивому росту, привлечению стратегических инвестиций и поддержке ключевых отраслей экономики.",
      missionTitle: "Миссия",
      missionText:
        "Достижение долгосрочного роста капитала и создание ценности для наших акционеров, содействие развитию экономики и укрепление связей между экономиками двух стран.",
    },
    portfolio: {
      badge: "Обзор портфеля",
      headingPart1: "Диверсифицированный портфель, устойчивые финансы,",
      headingPart2: "реинвестирование дивидендов для роста.",
      cta: "Изучить кейсы",
      items: [
        {
          id: "retail",
          title: "Ритейл / Торговые центры",
          image: "/Images/portfolio-retail.jpg",
          sectorTag: "Потребительский сектор",
          keyMetric: "Флагманские объекты",
          description:
            "UzOman развивает современные торговые центры и многофункциональные коммерческие пространства в Ташкенте, внедряя международные стандарты ритейла и архитектурного качества.",
        },
        {
          id: "realestate",
          title: "Недвижимость /\nБизнес-центры",
          image: "/Images/portfolio-realestate.svg",
          sectorTag: "Коммерческая недвижимость класса A",
          keyMetric: "Деловые кварталы",
          description:
            "Инвестиции в офисные комплексы класса A и знаковые бизнес-центры для международных корпораций, банков и быстрорастущих компаний в Центральной Азии.",
        },
        {
          id: "logistics",
          title: "Universal Logistics Services",
          image: "/Images/portfolio-logistics.svg",
          sectorTag: "Торговля и инфраструктура",
          keyMetric: "26% доля рынка",
          description:
            "Корпоративная стратегия UzOman тесно согласуется с государственным курсом на развитие логистической инфраструктуры. Владея крупнейшим контейнерным терминалом Ташкента (Universal Logistics Services и логистический центр Чукурсай), компания занимает около 26% рынка.",
        },
        {
          id: "hospitality",
          title: "Гостиничный бизнес",
          image: "/Images/portfolio-hospitality.svg",
          sectorTag: "Туризм и сервис",
          keyMetric: "Международные стандарты",
          description:
            "Поддержка растущей индустрии туризма и деловых поездок через стратегическое участие в капитале ведущих гостиничных комплексов и операторов.",
        },
        {
          id: "financial",
          title: "Финансовые услуги",
          image: "/Images/portfolio-finance.svg",
          sectorTag: "Лизинг и финансы",
          keyMetric: "Поддержка МСБ",
          description:
            "Расширение доступа бизнеса к капиталу, лизингу оборудования и корпоративным финансовым инструментам через участие в Uzbek Leasing International.",
        },
        {
          id: "education",
          title: "Образование",
          image: "/Images/portfolio-education.svg",
          sectorTag: "Человеческий капитал",
          keyMetric: "Будущие специалисты",
          description:
            "Инвестиции в современные образовательные проекты, обеспечивающие молодежь Узбекистана конкурентоспособными знаниями и практическими навыками.",
        },
      ],
    },
    timeline: {
      heading: "История UzOman",
      investmentsLabel: "Инвестиции",
      entries: [
        {
          year: 2010,
          headline: "Основание компании",
          summary:
            "Создана совместно ФРРУ и Инвестиционным управлением Омана с капиталом 300 млн долларов США.",
          investments: 1,
        },
        {
          year: 2012,
          headline: "Первые стратегические сделки",
          summary:
            "Запуск первых инвестиционных проектов в коммерческой инфраструктуре.",
          investments: 2,
        },
        {
          year: 2014,
          headline: "Второй раунд инвестиций.",
          summary: "Второй раунд инвестиций.",
          investments: 2,
        },
        {
          year: 2015,
          headline: "Второй раунд инвестиций.",
          summary: "Второй раунд инвестиций.",
          investments: 4,
        },
        {
          year: 2016,
          headline: "Расширение в финансовом секторе",
          summary:
            "Стратегические инвестиции в лизинг и недвижимость класса A.",
          investments: 6,
        },
        {
          year: 2017,
          headline: "Развитие логистических хабов",
          summary:
            "Крупные вложения в интермодальные терминалы Ташкента.",
          investments: 8,
        },
        {
          year: 2018,
          headline: "Диверсификация портфеля",
          summary:
            "Выход в секторы образования, гостиничного бизнеса и современного ритейла.",
          investments: 10,
        },
        {
          year: 2019,
          headline: "Устойчивый рост портфеля",
          summary:
            "Расширение активного портфеля до 13 компаний с высокими стандартами управления.",
          investments: 13,
        },
      ],
    },
    stats: {
      badge: "Статистика",
      heading: "UzOman в цифрах",
      p1: "Благодаря стратегическому планированию, преданности делу и прочным партнерским связям мы успешно реализовали множество значимых проектов, способствующих экономическому развитию и долгосрочному созданию стоимости.",
      p2: "Мы продолжаем расширять наше присутствие и стимулировать устойчивое развитие через стратегические инвестиции и инновации.",
      items: [
        {
          id: "nav",
          prefix: "US$ ",
          value: 270,
          suffix: " M",
          label: "Стоимость чистых активов (NAV)",
        },
        {
          id: "employees",
          prefix: "+",
          value: 2000,
          formatComma: true,
          label: "Сотрудников в группе",
        },
        {
          id: "portfolio",
          value: 13,
          label: "Портфельных компаний",
        },
        {
          id: "exited",
          value: 11,
          label: "Успешных выходов",
        },
        {
          id: "sectors",
          value: 6,
          label: "Отраслей экономики",
        },
      ],
    },
    team: {
      badge: "Команда",
      heading: "Руководство",
      subtitle:
        "UzOman возглавляет сильная и высококвалифицированная команда управления и инвестиций",
      experienceTitle: "Опыт и квалификация:",
      members: [
        {
          id: "omar",
          name: "Омар Бахрани",
          role: "Генеральный директор",
          image: "/Images/team-omar.jpg",
          qualifications: [
            "Генеральный директор UzOman с 2020 года.",
            "Более 18 лет опыта в сделках M&A, инвестиционном сопровождении и праве.",
            "Степень бакалавра права (LLB) Университета Халла и квалификация LPC (University of Law, Манчестер, Великобритания).",
          ],
        },
        {
          id: "shokhrukh",
          name: "Шохрух Нигманов",
          role: "Финансовый директор",
          image: "/Images/team-shokhrukh.svg",
          qualifications: [
            "Финансовый директор UzOman с 2015 года.",
            "Более 20 лет опыта в корпоративных финансах и аудите.",
            "Степень магистра в области финансового менеджмента и аудита (ТГТУ).",
          ],
        },
        {
          id: "mohammed",
          name: "Мохаммед Аль Абри",
          role: "Инвестиционный директор, CIO",
          image: "/Images/team-mohammed.svg",
          qualifications: [
            "Курирует поиск сделок, инвестиционную стратегию и распределение капитала.",
            "Более 15 лет опыта в прямых инвестициях и суверенных фондах.",
            "Степень MBA в области финансов.",
          ],
        },
        {
          id: "nabi",
          name: "Наби Тагиев",
          role: "Заместитель инвестиционного директора",
          image: "/Images/team-nabi.svg",
          qualifications: [
            "Специализируется на структурировании сделок и создании стоимости портфельных компаний.",
            "Обширный опыт в сделках в сфере логистики, недвижимости и финансов.",
            "Высшее образование в области экономики и корпоративных финансов.",
          ],
        },
        {
          id: "nurbek",
          name: "Нурбек Данишев",
          role: "Старший менеджер по инвестициям",
          image: "/Images/team-nurbek.svg",
          qualifications: [
            "Отвечает за мониторинг портфельных компаний и операционное развитие.",
            "Более 12 лет опыта в инвестиционном анализе и управлении активами.",
            "Образование в области международной экономики и финансов.",
          ],
        },
        {
          id: "abror",
          name: "Аброр Шарустамов",
          role: "Старший юридический менеджер",
          image: "/Images/team-abror.svg",
          qualifications: [
            "Курирует корпоративное управление, структурирование сделок и комплаенс.",
            "Более 10 лет юридического сопровождения международных инвесторов.",
            "Степень магистра международного коммерческого права (LLM).",
          ],
        },
      ],
    },
    news: {
      badge: "Будьте в курсе наших событий",
      heading: "Новости",
      viewAll: "Все новости",
      readArticle: "Читать статью",
      articles: [
        {
          id: "highway-logistics",
          title:
            "UzOman расширяет логистический портфель для поддержки экономического роста Узбекистана",
          image: "/Images/news-logistics.jpg",
          tags: ["Экономика Узбекистана", "Логистика"],
          date: "23.08.2024",
          readTime: "5 мин. чтения",
          excerpt:
            "Расширение интермодальных контейнерных терминалов и таможенных складов укрепляет торговые коридоры региона.",
          body: [
            "Узбекско-Оманская Инвестиционная Компания объявила о расширении логистической инфраструктуры, подтверждая долгосрочную приверженность модернизации транспортных коридоров Узбекистана.",
            "Через участие в Universal Logistics Services и логистическом центре Чукурсай портфель обеспечивает около 26% рынка контейнерных перевозок Ташкента.",
            "Проект снижает логистические издержки для экспортеров и способствует росту региональной торговли.",
          ],
        },
        {
          id: "uzbekleasing",
          title:
            "Подписка на дополнительный выпуск акций АО «Uzbekleasing International»",
          image: "/Images/news-finance.jpg",
          tags: ["Отношения с инвесторами"],
          date: "18.08.2024",
          readTime: "5 мин. чтения",
          excerpt:
            "Увеличение капитала укрепляет лизинговое финансирование малого и среднего бизнеса по всей стране.",
          body: [
            "UzOman завершила участие в дополнительной эмиссии акций АО «Uzbekleasing International», подтвердив уверенность в устойчивости и лидерстве компании на рынке лизинга.",
            "Привлеченные средства направляются на финансирование производственного оборудования, сельхозтехники и коммерческого транспорта для предпринимателей Узбекистана.",
            "Совместно с менеджментом продолжается развитие международных стандартов управления рисками.",
          ],
        },
        {
          id: "annual-report-2022",
          title: "Основные итоги UzOman 2022",
          image: "/Images/news-report.svg",
          tags: ["Отчет"],
          date: "23.08.2024",
          readTime: "3 мин. чтения",
          excerpt:
            "Обзор роста чистых активов, реинвестирования дивидендов и развития 13 портфельных компаний.",
          body: [
            "В отчете представлены ключевые результаты работы: стоимость чистых активов достигла 270 млн долларов США, а численность сотрудников группы превысила 2 000 человек.",
            "Стабильные финансовые показатели позволили реинвестировать прибыль в развитие логистики, недвижимости и финансовых сервисов.",
            "UzOman продолжает укреплять инвестиционное партнерство между Оманом и Узбекистаном.",
          ],
        },
      ],
    },
    contact: {
      badge: "Связаться с нами",
      heading: "Построим сильное будущее вместе",
      partnerPrefix: "По вопросам партнерства и инвестиций: перейдите на страницу",
      partnerLink: "Стать партнером",
      careerPrefix: "По вопросам трудоустройства: перейдите на страницу",
      careerLink: "Карьера",
      formTitle: "Пожалуйста, заполните форму.",
      subjectPlaceholder: "Выберите тему",
      subjects: [
        "Партнерство и соинвестиции",
        "Инвестиционное предложение",
        "Отношения с инвесторами",
        "Карьера в компании",
        "СМИ и общие вопросы",
      ],
      fullName: "Полное имя",
      phone: "Телефон",
      email: "E-mail",
      comments: "Комментарий",
      send: "Отправить",
      successTitle: "Заявка отправлена",
      successMessage:
        "Благодарим за обращение в Узбекско-Оманскую Инвестиционную Компанию. Наша команда свяжется с вами в ближайшее время.",
      sendAnother: "Отправить еще сообщение",
      validationError: "Пожалуйста, укажите имя, e-mail и выберите тему.",
    },
    footer: {
      navigationTitle: "Навигация",
      contactsTitle: "Контакты",
      phoneLabel: "Телефон:",
      emailLabel: "Email:",
      addressLabel: "Адрес:",
      addressValue: "пр. Амира Темура, 95А, UzOman Tower, Ташкент, 100084",
      backToTop: "Наверх",
      privacyPolicy: "Политика конфиденциальности",
      companyLegal: "ООО «Узбекско-Оманская Инвестиционная Компания»",
      rights: "© 2024 Все права защищены.",
    },
  },
};
