export type Locale = "en" | "ja";

export const DEFAULT_LOCALE: Locale = "en";

export function localePath(lang: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (lang === "ja") {
    return normalized === "/" ? "/ja/" : `/ja${normalized}`;
  }
  return normalized;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname.startsWith("/ja/")
    ? pathname.slice(3)
    : pathname === "/ja"
      ? "/"
      : pathname || "/";
  return localePath(target, clean);
}

export const UI_STRINGS = {
  en: {
    siteName: "Query Arrival",
    siteTagline: "The systematic guide to the jQuery ecosystem & Web UI engineering",
    nav: {
      home: "Home",
      gettingStarted: "Getting Started",
      uiParts: "UI Parts",
      libraries: "Libraries",
      recipes: "Recipes",
      frameworks: "UI / CSS Frameworks",
      comparisons: "Comparisons",
      learningPaths: "Learning Paths",
      glossary: "Glossary",
      policy: "Compatibility & Policy",
    },
    hero: {
      eyebrow: "Interactive Reference & Live Demos",
      headline: "Mastering Web UI from jQuery to Modern",
      subheadline:
        "Learn UI component names, compare real libraries, run isolated live demos, and build production-grade multi-plugin recipes.",
      ctaPrimary: "Explore Libraries",
      ctaSecondary: "Try Advanced Search Recipe",
      searchPlaceholder:
        "Search UI parts, libraries, aliases (e.g. Lightbox, Select2, Spreadsheet, Modal)...",
    },
    home: {
      entryHeading: "Three Ways In",
      entrySub: "Start from what you want to build, the UI pattern name, or a specific library.",
      entryBuildTitle: "What to Build",
      entryBuildDesc:
        "6 interactive multi-library recipes: X-style Advanced Search, Sheets-style Spreadsheet, Admin, Booking, EC, Cookie Consent.",
      entryUiTitle: "UI Parts Atlas",
      entryUiDesc:
        "Browse Lightbox, Carousel, Toast, Select, Datepicker, Breadcrumb — including when native HTML/CSS is enough.",
      entryLibTitle: "Library Directory",
      entryLibDesc:
        "56+ verified libraries with jQuery dependency status, real license checks, maintenance facts, and live demos.",
      featuredRecipes: "Flagship Interactive Recipes",
      featuredRecipesSub: "Real plugins running inside isolated iframes — no mocked UI.",
      mapHeading: "26-Category Ecosystem Map",
      mapSub: "Every major UI category mapped with selection criteria and verified libraries.",
      pathsHeading: "Structured Learning Paths",
      viewAll: "View all",
      openDemo: "Open interactive recipe",
    },
    docs: {
      onThisPage: "On this page",
      previous: "Previous",
      next: "Next",
      themeLight: "Light",
      themeDark: "Dark",
      themeSystem: "System",
      searchBtn: "Search",
      menuBtn: "Menu",
      relatedRecipes: "Used in Recipes",
      compareCandidates: "Compare With",
      nextReading: "Read Next",
    },
    demo: {
      preview: "Preview",
      html: "HTML",
      css: "CSS",
      js: "JavaScript",
      copy: "Copy",
      copied: "Copied",
      reset: "Reset",
      deps: "Dependencies",
      eventLog: "Event Log",
      clearLog: "Clear",
      loading: "Loading isolated demo...",
      loadError: "Failed to load demo assets.",
      retry: "Retry",
      isolationNote:
        "Isolated same-origin iframe for CSS & dependency separation (runs curated source only).",
    },
    filter: {
      searchLabel: "Search (EN / JP / aliases / use cases)",
      allCategories: "All categories",
      allRelations: "All jQuery relations",
      allDifficulties: "All levels",
      allLicenses: "All licenses",
      demoOnly: "Live demo only",
      detailOnly: "Deep-dive guide only",
      resetFilters: "Reset filters",
      resultsCount: "libraries matched",
      noResults: "No libraries matched the current filter criteria.",
    },
    badges: {
      required: "jQuery Required",
      optional: "jQuery Optional",
      independent: "No jQuery",
      unverified: "Unverified",
      "oss-permissive": "Permissive OSS",
      "oss-copyleft": "Copyleft (GPL)",
      "commercial-or-dual": "Commercial / Dual",
      "historical-standard": "Historical Standard",
      "new-adoption-candidate": "New Adoption Candidate",
      "legacy-maintenance": "Legacy Maintenance",
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced",
      liveDemo: "Live Demo",
      deepDive: "Deep Dive",
      overview: "Overview",
    },
  },
  ja: {
    siteName: "Query Arrival",
    siteTagline: "jQueryエコシステムとWeb UI実装を体系的に学ぶ総合ガイド",
    nav: {
      home: "ホーム",
      gettingStarted: "はじめてのjQuery",
      uiParts: "UIパーツ図鑑",
      libraries: "ライブラリ図鑑",
      recipes: "実践レシピ",
      frameworks: "UI／CSSフレームワーク",
      comparisons: "比較",
      learningPaths: "学習ルート",
      glossary: "用語集",
      policy: "互換性・編集方針",
    },
    hero: {
      eyebrow: "インタラクティブ図鑑 & 本物動作デモ",
      headline: "Web UIの全体像を、jQueryから実務まで。",
      subheadline:
        "UIパーツの名前と使いどころを自然に覚え、本物のライブラリが動くデモを操作し、複数プラグイン連携の実践アプリまで体系的に学べます。",
      ctaPrimary: "ライブラリ図鑑を見る",
      ctaSecondary: "高度検索レシピを試す",
      searchPlaceholder:
        "UIパーツ・ライブラリ・用途で検索（例: 画像を拡大, Lightbox, プルダウン, Select2, 表計算）...",
    },
    home: {
      entryHeading: "3つの入口から探す",
      entrySub: "「作りたいもの」「UIパーツ」「ライブラリ名」のどこからでも迷わず到達できます。",
      entryBuildTitle: "作りたいもの（実践レシピ）",
      entryBuildDesc:
        "X風高度検索・Google Sheets風売上計画表・受注管理・予約カレンダー・EC商品詳細・Cookie同意の6本。",
      entryUiTitle: "UIパーツ図鑑",
      entryUiDesc:
        "Lightbox・Carousel・Toast・Select・パンくず等。標準HTML/CSSで十分な条件も明示。",
      entryLibTitle: "ライブラリ図鑑",
      entryLibDesc:
        "56件以上の根拠確認済みライブラリ。jQuery依存・ライセンス・保守状況・動作デモで絞り込み可能。",
      featuredRecipes: "代表インタラクティブ・レシピ",
      featuredRecipesSub: "隔離されたiframe内で本物のライブラリAPIが動作します。",
      mapHeading: "26カテゴリ・エコシステム地図",
      mapSub: "主要UIカテゴリごとに「いつ必要か」「代表候補」「選び方」を整理。",
      pathsHeading: "目的別の学習ルート",
      viewAll: "一覧を見る",
      openDemo: "実践デモを開く",
    },
    docs: {
      onThisPage: "目次",
      previous: "前の記事",
      next: "次の記事",
      themeLight: "ライト",
      themeDark: "ダーク",
      themeSystem: "OS準拠",
      searchBtn: "検索",
      menuBtn: "メニュー",
      relatedRecipes: "この部品が使われているレシピ",
      compareCandidates: "比較する候補",
      nextReading: "次に読む記事",
    },
    demo: {
      preview: "Preview",
      html: "HTML",
      css: "CSS",
      js: "JavaScript",
      copy: "コピー",
      copied: "コピー済",
      reset: "リセット",
      deps: "依存ライブラリ",
      eventLog: "イベントログ",
      clearLog: "クリア",
      loading: "独立iframeデモを読み込み中...",
      loadError: "デモ資産の読み込みに失敗しました。",
      retry: "再試行",
      isolationNote:
        "CSSと依存バージョンの隔離に同一オリジンiframeを使用（管理済みソースのみ実行）。",
    },
    filter: {
      searchLabel: "キーワード検索（日本語・英語・別名・用途）",
      allCategories: "すべてのカテゴリ",
      allRelations: "jQueryとの関係（すべて）",
      allDifficulties: "難易度（すべて）",
      allLicenses: "ライセンス区分（すべて）",
      demoOnly: "動作デモありのみ",
      detailOnly: "詳解記事ありのみ",
      resetFilters: "条件をリセット",
      resultsCount: "件のライブラリが該当",
      noResults: "条件に一致するライブラリが見つかりませんでした。",
    },
    badges: {
      required: "jQuery必須",
      optional: "jQuery任意",
      independent: "jQuery非依存",
      unverified: "未確認",
      "oss-permissive": "OSS（MIT/BSD/Apache等）",
      "oss-copyleft": "コピーレフト（GPL）",
      "commercial-or-dual": "商用／デュアル",
      "historical-standard": "歴史的な定番",
      "new-adoption-candidate": "新規採用候補",
      "legacy-maintenance": "既存保守向け",
      beginner: "初級",
      intermediate: "中級",
      advanced: "上級",
      liveDemo: "動作デモあり",
      deepDive: "詳解記事",
      overview: "概要",
    },
  },
} as const;

export function t(lang: Locale) {
  return UI_STRINGS[lang];
}
