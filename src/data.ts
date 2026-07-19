export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  headline: string;
  summary: string;
  role: string;
  stack: string[];
  proof: string[];
  ru: {
    headline: string;
    summary: string;
    role: string;
    proof: string[];
  };
  status: "Live";
  category: "Flagship" | "Commercial" | "AI" | "Systems";
  images: string[];
  accent: string;
  links: ProjectLink[];
};

export const sceneImages = [
  "/assets/apps/musebeauty/home-desktop.png",
  "/assets/optimized/later-feed.png",
  "/assets/optimized/commanddeck-1.png",
  "/assets/optimized/priva-home.png",
  "/assets/optimized/plushdex-feed.png",
  "/assets/optimized/krishaai-search-mobile.jpg",
  "/assets/optimized/grandmaster-home.png",
  "/assets/optimized/shoq-screenshot.jpg",
  "/assets/optimized/later-detail.png",
];

export const projects: Project[] = [
  {
    id: "musebeauty",
    name: "MUSE Beauty",
    headline: "Full-stack beauty commerce platform with 1,500+ products and automated inventory sync.",
    summary:
      "A production storefront for a professional cosmetics boutique in Aktobe, combining a branded shopping experience, live catalog, cart and checkout with an operations-ready commerce backend.",
    role: "Built the Next.js storefront, Medusa backend and admin, Paloma365/Kaspi catalog sync, SEO, deployment pipeline and production infrastructure.",
    stack: ["Next.js", "React", "Medusa v2", "PostgreSQL", "Redis", "Docker", "Coolify", "Paloma365", "Kaspi"],
    proof: ["Live commerce at musebeauty.kz", "1,500+ products in production", "Inventory sync every 15 minutes"],
    ru: {
      headline: "Full-stack beauty commerce платформа с 1 500+ товарами и автоматической синхронизацией остатков.",
      summary:
        "Production-витрина для бутика профессиональной косметики в Актобе: брендовый shopping experience, живой каталог, корзина и checkout вместе с полноценным commerce backend.",
      role: "Собрал Next.js storefront, Medusa backend и admin, синхронизацию каталога Paloma365/Kaspi, SEO, deployment pipeline и production infrastructure.",
      proof: ["Live commerce на musebeauty.kz", "1 500+ товаров в production", "Синхронизация остатков каждые 15 минут"],
    },
    status: "Live",
    category: "Flagship",
    images: ["/assets/apps/musebeauty/home-desktop.png", "/assets/apps/musebeauty/store-mobile.png"],
    accent: "#ee8481",
    links: [{ label: "Web", href: "https://musebeauty.kz" }],
  },
  {
    id: "later",
    name: "Later",
    headline: "AI read-later system that turns saved links into searchable knowledge.",
    summary:
      "A production Flutter app and web surface for saving anything, summarizing it with AI, auto-tagging content, and finding links by meaning instead of exact titles.",
    role: "Founder-engineer: mobile app, share extension, AI workflow, store releases, web launch.",
    stack: ["Flutter", "Dart", "Supabase", "Gemini", "RevenueCat", "Vercel", "App Store Connect", "Google Play"],
    proof: ["iOS App Store live", "Google Play production live", "Vercel production live"],
    ru: {
      headline: "AI read-later система, которая превращает сохранённые ссылки в поисковую базу знаний.",
      summary:
        "Production Flutter-приложение и веб-поверхность для сохранения контента, AI-выжимок, автотегов и поиска по смыслу вместо точного названия.",
      role: "Founder-engineer: мобильное приложение, share extension, AI workflow, store-релизы и веб-запуск.",
      proof: ["iOS App Store live", "Google Play production live", "Vercel production live"],
    },
    status: "Live",
    category: "Flagship",
    images: ["/assets/optimized/later-feed.png", "/assets/optimized/later-detail.png", "/assets/optimized/later-add.png"],
    accent: "#23d5ff",
    links: [
      { label: "App Store", href: "https://apps.apple.com/kz/app/later-save-now-read-later/id6779813665" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=space.meoa.later" },
      { label: "Web", href: "https://later.meoa.space" },
    ],
  },
  {
    id: "commanddeck",
    name: "CommandDeck",
    headline: "iPhone-to-Mac remote with local networking, widgets, helper tooling and subscriptions.",
    summary:
      "A universal Apple-platform product that controls volume, media, app launch and keep-awake flows from iPhone to Mac over the local network.",
    role: "Designed and built the iOS/macOS app, networking, StoreKit flow, helper architecture, website and App Store release pipeline.",
    stack: ["SwiftUI", "Swift", "Bonjour", "WebSocket", "StoreKit", "Widgets", "LaunchAgent", "Vercel"],
    proof: ["App Store live", "Production marketing site", "Mac helper architecture"],
    ru: {
      headline: "iPhone-to-Mac remote с локальной сетью, виджетами, helper tooling и подписками.",
      summary:
        "Универсальный Apple-platform продукт: управление громкостью, медиа, запуском приложений и keep-awake сценариями с iPhone на Mac по локальной сети.",
      role: "Спроектировал и собрал iOS/macOS app, networking, StoreKit flow, helper architecture, website и App Store release pipeline.",
      proof: ["App Store live", "Production marketing site", "Mac helper architecture"],
    },
    status: "Live",
    category: "Systems",
    images: ["/assets/optimized/commanddeck-1.png", "/assets/optimized/commanddeck-2.png"],
    accent: "#ffb454",
    links: [
      { label: "App Store", href: "https://apps.apple.com/kz/app/commanddeck-remote-for-mac/id6774549798" },
      { label: "Web", href: "https://commanddeck.meoa.space" },
    ],
  },
  {
    id: "priva",
    name: "Priva",
    headline: "On-device privacy editor for redacting faces, plates, screens, photos and videos.",
    summary:
      "A privacy-first Flutter product using on-device ML to detect sensitive visual information and export redacted media without cloud processing.",
    role: "Built cross-platform app flows, screenshot pipeline, store metadata, release automation and production website.",
    stack: ["Flutter", "Dart", "ML Kit", "On-device AI", "Video processing", "Fastlane", "Google Play", "Vercel"],
    proof: ["Google Play console live", "Production website", "Offline-first privacy architecture"],
    ru: {
      headline: "On-device privacy editor для редактирования лиц, номеров, экранов, фото и видео.",
      summary:
        "Privacy-first Flutter-продукт с локальным ML, который находит чувствительную визуальную информацию и экспортирует отредактированные медиа без облачной обработки.",
      role: "Собрал cross-platform app flows, screenshot pipeline, store metadata, release automation и production website.",
      proof: ["Google Play console live", "Production website", "Offline-first privacy architecture"],
    },
    status: "Live",
    category: "AI",
    images: ["/assets/optimized/priva-home.png", "/assets/optimized/priva-blur.png"],
    accent: "#00d39e",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.rka.priva" },
      { label: "Web", href: "https://priva.meoa.space" },
    ],
  },
  {
    id: "plushdex",
    name: "PlushDex",
    headline: "Cozy collectible catalog with AI identification and a production release site.",
    summary:
      "A Flutter collection app for plushies and figures, with capture/import flows, AI-assisted details, favorites and tags.",
    role: "Built app, release website, store assets, metadata and Play internal production pipeline.",
    stack: ["Flutter", "Dart", "AI identification", "RevenueCat", "Vercel", "Google Play", "App Store Connect"],
    proof: ["Production web live", "Google Play app record", "App Store Connect app record"],
    ru: {
      headline: "Уютный каталог коллекций с AI identification и production release site.",
      summary:
        "Flutter-приложение для коллекционирования плюшевых игрушек и фигурок: capture/import, AI-assisted details, favorites и tags.",
      role: "Собрал приложение, release website, store assets, metadata и Google Play pipeline.",
      proof: ["Production web live", "Google Play app record", "App Store Connect app record"],
    },
    status: "Live",
    category: "AI",
    images: ["/assets/optimized/plushdex-feed.png", "/assets/optimized/plushdex-detail.png"],
    accent: "#ff7ab6",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=space.meoa.plushdex" },
      { label: "Web", href: "https://plushdex.meoa.space" },
    ],
  },
  {
    id: "krishaai",
    name: "KrishaAI",
    headline: "AI real-estate search interface across native Apple and production web surfaces.",
    summary:
      "A real-estate assistant that turns listing search into an AI conversation, with saved listings, detail pages and Supabase-backed workflows.",
    role: "Built web product, Swift app foundation, AI chat routing, data flows and deployment pipeline.",
    stack: ["Next.js", "React", "TypeScript", "SwiftUI", "Supabase", "AI SDK", "Vercel"],
    proof: ["Production web live", "Native Apple app codebase", "AI search concept shipped"],
    ru: {
      headline: "AI real-estate search interface для native Apple и production web поверхностей.",
      summary:
        "Real-estate assistant, который превращает поиск объявлений в AI conversation, со saved listings, detail pages и Supabase-backed workflows.",
      role: "Собрал web product, Swift app foundation, AI chat routing, data flows и deployment pipeline.",
      proof: ["Production web live", "Native Apple app codebase", "AI search concept shipped"],
    },
    status: "Live",
    category: "AI",
    images: [
      "/assets/optimized/krishaai-search-mobile.jpg",
      "/assets/optimized/krishaai-detail-mobile.jpg",
      "/assets/optimized/krishaai-favorites-mobile.jpg",
    ],
    accent: "#5ee1a9",
    links: [
      { label: "Web", href: "https://krisha-ai-rasul-kainazarovs-projects.vercel.app" },
    ],
  },
  {
    id: "grandmaster",
    name: "Grandmaster",
    headline: "Released sports-club mobile system for groups, invoices, chats, videos and documents.",
    summary:
      "A Flutter app connected to the Grandmaster production backend, built for sports sections managing members, content, payments and communication.",
    role: "Implemented mobile app screens, API integration, realtime chat/video flows, deep links and release assets.",
    stack: ["Flutter", "Dart", "Firebase", "WebSocket", "REST API", "Push notifications", "Deep links"],
    proof: ["Production domain", "Released client build", "Store-ready screenshots"],
    ru: {
      headline: "Released sports-club mobile system для групп, счетов, чатов, видео и документов.",
      summary:
        "Flutter-приложение, подключенное к production backend Grandmaster, для спортивных секций: участники, контент, платежи и коммуникация.",
      role: "Реализовал mobile screens, API integration, realtime chat/video flows, deep links и release assets.",
      proof: ["Production domain", "Released client build", "Store-ready screenshots"],
    },
    status: "Live",
    category: "Commercial",
    images: ["/assets/optimized/grandmaster-home.png", "/assets/optimized/grandmaster-groups.png"],
    accent: "#f0e54d",
    links: [
      { label: "Web", href: "https://app.grandmaster.club" },
    ],
  },
  {
    id: "gotome",
    name: "GoToMe",
    headline: "Sports events app with maps, community activity discovery and local event flows.",
    summary:
      "A Flutter mobile product for discovering sports events on a map, browsing community activities and managing event participation.",
    role: "Built mobile UI, maps, profile flows, event cards, filters and backend-connected screens.",
    stack: ["Flutter", "Dart", "Google Maps", "Geolocation", "REST API", "Provider", "Custom UI"],
    proof: ["Released sports app codebase", "Map-heavy mobile UX", "Mobile product"],
    ru: {
      headline: "Sports events app с картами, community activity discovery и local event flows.",
      summary:
        "Flutter mobile product для поиска спортивных событий на карте, просмотра community activities и участия в событиях.",
      role: "Собрал mobile UI, maps, profile flows, event cards, filters и backend-connected screens.",
      proof: ["Released sports app codebase", "Map-heavy mobile UX", "Mobile product"],
    },
    status: "Live",
    category: "Commercial",
    images: ["/assets/optimized/gotome-icon.png"],
    accent: "#2dd4ff",
    links: [],
  },
  {
    id: "shoq",
    name: "Shoq Doner",
    headline: "Commercial food ordering app published on the App Store.",
    summary:
      "A customer-facing mobile app for a restaurant brand, with store presence, polished mobile UI and production release requirements.",
    role: "Commercial mobile engineering and release contribution.",
    stack: ["Mobile app delivery", "App Store release", "API integration", "Production QA"],
    proof: ["App Store live", "Commercial client product", "Public store listing"],
    ru: {
      headline: "Коммерческое food ordering приложение, опубликованное в App Store.",
      summary:
        "Customer-facing mobile app для ресторанного бренда со store presence, polished mobile UI и production release requirements.",
      role: "Commercial mobile engineering и release contribution.",
      proof: ["App Store live", "Commercial client product", "Public store listing"],
    },
    status: "Live",
    category: "Commercial",
    images: ["/assets/optimized/shoq-screenshot.jpg"],
    accent: "#ff4f32",
    links: [{ label: "App Store", href: "https://apps.apple.com/kz/app/shoq-doner/id1589058019" }],
  },
  {
    id: "malina",
    name: "Malina Group",
    headline: "Commercial group app published on the App Store.",
    summary:
      "A public App Store product for Malina Group, included as commercial release work with production distribution requirements.",
    role: "Commercial mobile engineering and App Store release contribution.",
    stack: ["Mobile app delivery", "App Store release", "Production QA", "Client collaboration"],
    proof: ["App Store live", "Commercial client product", "Public store listing"],
    ru: {
      headline: "Коммерческое group app, опубликованное в App Store.",
      summary:
        "Public App Store product для Malina Group, включённый как commercial release work с production distribution requirements.",
      role: "Commercial mobile engineering и App Store release contribution.",
      proof: ["App Store live", "Commercial client product", "Public store listing"],
    },
    status: "Live",
    category: "Commercial",
    images: ["/assets/optimized/malina-icon.jpg"],
    accent: "#d5ff3f",
    links: [
      { label: "App Store", href: "https://apps.apple.com/kz/app/malin%D0%B0-group/id6498626634" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=kz.pinfinity.malinagroup&hl=ru" },
    ],
  },
];

export const stackGroups = [
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "SwiftUI", "Swift", "StoreKit", "Widgets", "App Intents", "Deep links"],
  },
  {
    title: "AI & Data",
    items: ["Gemini", "AI SDK", "Supabase", "Postgres", "Semantic search", "On-device ML", "Embeddings"],
  },
  {
    title: "Backend & Infra",
    items: ["Medusa", "PostgreSQL", "Redis", "Docker", "Coolify", "REST APIs", "WebSocket", "Vercel", "CI/CD"],
  },
  {
    title: "Product",
    items: ["Release strategy", "ASO metadata", "Screenshots", "Payments", "Subscriptions", "Privacy-first UX"],
  },
];

export const results = [
  { value: "10", label: "live products in the portfolio" },
  { value: "7", label: "App Store Connect records managed" },
  { value: "8", label: "Google Play apps accessible" },
  { value: "6", label: "Vercel production surfaces shipped" },
];

export const agentCapabilities = [
  {
    title: "AI coding agents",
    ruTitle: "AI coding agents",
    text: "Fluent with Codex, Claude Code, Cursor, GitHub Copilot-style workflows and multi-agent development loops.",
    ruText:
      "Уверенно работаю с Codex, Claude Code, Cursor, GitHub Copilot-style workflows и multi-agent development loops.",
  },
  {
    title: "MCP servers",
    ruTitle: "MCP servers",
    text: "Design and build Model Context Protocol servers that expose databases, internal APIs, filesystems and product tools to agents.",
    ruText:
      "Проектирую и разрабатываю Model Context Protocol servers для доступа агентов к базам, internal APIs, файловым системам и product tools.",
  },
  {
    title: "Plugins & skills",
    ruTitle: "Plugins & skills",
    text: "Create agent plugins, reusable skills, tool schemas, command runners and automation layers for release, QA and support workflows.",
    ruText:
      "Создаю agent plugins, reusable skills, tool schemas, command runners и automation layers для release, QA и support workflows.",
  },
  {
    title: "Production automation",
    ruTitle: "Production automation",
    text: "Ship with App Store Connect, Google Play, Vercel, GitHub Actions, Fastlane and custom CLIs wired into agent-assisted workflows.",
    ruText:
      "Деплою через App Store Connect, Google Play, Vercel, GitHub Actions, Fastlane и custom CLIs, встроенные в agent-assisted workflows.",
  },
];

export const uiCopy = {
  en: {
    navWork: "Work",
    navStack: "Stack",
    navAgents: "Agents",
    navContact: "Contact",
    heroTitle: "Rassul Kainazarov",
    heroLead:
      "Mobile, AI and full-stack product engineer shipping from blank repo to stores and production infrastructure.",
    heroBody:
      "I build Flutter, Swift, React and AI-backed products with the machinery around them: commerce backends, payments, CI/CD, internal tools, App Store Connect, Google Play and production web.",
    primaryCta: "View live work",
    secondaryCta: "Contact",
    liveLabel: "Live",
    proofLabel: "Proof",
    roleLabel: "Role",
    stackLabel: "Stack",
    flagshipTitle: "Shipped Products",
    flagshipText:
      "A focused selection of production apps and web surfaces with real screenshots, store pages and live deployments.",
    commercialTitle: "Commercial Releases",
    commercialText:
      "Client and domain-specific mobile work where distribution, QA and production constraints mattered as much as UI.",
    agentsTitle: "AI Agent Engineering",
    agentsText:
      "Beyond using agents for speed, I build the infrastructure that makes agents useful inside real engineering teams.",
    stackTitle: "Technology Stack",
    stackText:
      "Mobile-first product engineering with backend, AI, release automation and distribution handled end to end.",
    resultsTitle: "Release Signals",
    resultsText:
      "A compact view of the live product, store and production web inventory represented in this portfolio.",
    contactTitle: "Let’s build something that ships.",
    contactText:
      "Available for product engineering roles and high-ownership mobile, AI and release automation work.",
    phone: "+77064213057",
    email: "anortus@icloud.com",
    open: "Open",
    conceptAlt: "Portfolio visual concept",
  },
  ru: {
    navWork: "Проекты",
    navStack: "Стэк",
    navAgents: "Агенты",
    navContact: "Контакты",
    heroTitle: "Расул Кайназаров",
    heroLead:
      "Mobile, AI и full-stack product engineer: довожу продукты от пустого репозитория до сторов и production infrastructure.",
    heroBody:
      "Собираю продукты на Flutter, Swift, React и AI-инфраструктуре вместе с commerce backend, payments, CI/CD, internal tools, App Store Connect, Google Play и production web.",
    primaryCta: "Смотреть проекты",
    secondaryCta: "Связаться",
    liveLabel: "Live",
    proofLabel: "Подтверждение",
    roleLabel: "Роль",
    stackLabel: "Стэк",
    flagshipTitle: "Запущенные продукты",
    flagshipText:
      "Выборка production apps и web surfaces с реальными скриншотами, store pages и live deployments.",
    commercialTitle: "Коммерческие релизы",
    commercialText:
      "Клиентские и domain-specific мобильные проекты, где distribution, QA и production constraints важны не меньше интерфейса.",
    agentsTitle: "AI Agent Engineering",
    agentsText:
      "Я не только использую агентов для скорости, но и строю инфраструктуру, которая делает их полезными внутри реальных инженерных процессов.",
    stackTitle: "Технологический стэк",
    stackText:
      "Mobile-first product engineering с backend, AI, release automation и distribution под ключ.",
    resultsTitle: "Release signals",
    resultsText:
      "Короткая сводка live-продуктов, store-релизов и production web, представленных в этом портфолио.",
    contactTitle: "Соберём продукт, который дойдёт до релиза.",
    contactText:
      "Открыт к product engineering ролям и задачам с высокой ответственностью в mobile, AI и release automation.",
    phone: "+77064213057",
    email: "anortus@icloud.com",
    open: "Открыть",
    conceptAlt: "Визуальный концепт портфолио",
  },
} as const;
