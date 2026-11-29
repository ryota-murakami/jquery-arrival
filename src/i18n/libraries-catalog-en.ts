export interface LibraryBaseTranslation {
  shortDesc: string;
  useCases: string[];
  edition?: string;
  lineage: string;
  freeScope: string;
  paidExtensions: string;
  maintenanceFact: string;
  jqVer?: string;
}

const ALL_FREE = "All features free for commercial use";
const NONE = "None";

export const LIBRARIES_CATALOG_EN: Record<string, LibraryBaseTranslation> = {
  "jquery-migrate": {
    shortDesc:
      "Official migration helper that warns on and temporarily restores removed/deprecated APIs across jQuery major upgrades.",
    useCases: ["jQuery 3→4 migration audits", "Detecting deprecated APIs in legacy plugins"],
    lineage: "Official jQuery migration helper (4.0.x targets jQuery 4)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "4.0.2 released on 2026-01-21; officially supports jQuery 4 upgrades.",
  },
  "materialize-community-fork": {
    shortDesc:
      "Actively maintained community fork continuing the stalled Dogfalo/materialize Material Design framework.",
    useCases: ["Ongoing Material Design UI maintenance", "Migrating off Dogfalo 1.0"],
    lineage: "Official community continuation fork of Dogfalo/materialize",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.4.0 released on 2026-09-24; separate package and docs from Dogfalo 1.0.0.",
  },
  "foundation-sites": {
    shortDesc:
      "Veteran accessibility- and responsive-first UI framework with jQuery-backed interactive plugins.",
    useCases: ["Maintaining existing Foundation sites", "Complex responsive grid systems"],
    lineage: "Originated at ZURB; community-maintained",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "6.9.0 released on 2024-09-27.",
  },
  "semantic-ui": {
    shortDesc:
      "Popular jQuery UI framework known for natural-language class names (actively succeeded by Fomantic UI).",
    useCases: ["Maintaining legacy Semantic UI apps", "Source codebase for Fomantic UI migrations"],
    lineage: "Original project (active community successor is Fomantic UI)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact:
      "Updates slowed after 2.5.0 (2022-10-06); Fomantic UI is widely used for ongoing work.",
  },
  "fomantic-ui": {
    shortDesc:
      "Active community fork of Semantic UI adding Toast, Calendar, and modern fixes on top of jQuery.",
    useCases: ["Continuing Semantic UI codebases", "Unified jQuery admin UI with Toast & Modal"],
    lineage: "Active community fork of Semantic UI",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.9.4 released on 2025-02-23.",
  },
  uikit: {
    shortDesc:
      "Clean, modular UI framework shipping rich JavaScript components without any jQuery dependency.",
    useCases: ["Minimal corporate & media sites", "jQuery-free full UI stacks"],
    lineage: "v2 depended on jQuery; v3+ is jQuery-independent",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "3.25.31 released on 2026-11-10; very active.",
  },
  purecss: {
    shortDesc: "Ultra-lightweight modular CSS set providing minimal grids, forms, and tables.",
    useCases: ["Lightweight page styling base", "Minimal CSS paired with jQuery"],
    lineage: "Lightweight CSS framework originally from Yahoo",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "3.1.0 released on 2026-09-28.",
  },
  milligram: {
    shortDesc:
      "~2KB gzipped micro CSS framework focused on clean typography and minimal form styling.",
    useCases: ["Small demos and prototypes", "Tiny CSS foundation"],
    lineage: "Minimalist CSS micro-framework",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 1.4.1 (2020).",
  },
  "kendo-ui": {
    shortDesc:
      "Commercial UI suite offering 100+ enterprise widgets including grids, schedulers, and pivot tables.",
    useCases: ["Core enterprise systems", "Projects requiring vendor-backed SLA support"],
    lineage: "Progress / Telerik commercial UI suite",
    freeScope: "Evaluation only; paid commercial license required for production",
    paidExtensions: "Commercial product",
    maintenanceFact: "Updated 2026-11-11 with ongoing commercial releases.",
  },
  devextreme: {
    shortDesc:
      "Integrated enterprise grid, chart, and scheduler suite supporting jQuery, React, and Angular.",
    useCases: ["Large-scale business web apps", "High-density data visualization"],
    lineage: "DevExpress enterprise UI suite",
    freeScope: "Non-commercial restrictions apply; paid license required for commercial use",
    paidExtensions: "Commercial product",
    maintenanceFact: "26.1.6 released on 2026-10-23.",
  },
  jqwidgets: {
    shortDesc: "Enterprise grid, scheduler, and pivot widget suite with jQuery integration.",
    useCases: ["Business application development", "Maintaining existing jQWidgets screens"],
    lineage: "jQWidgets commercial suite",
    freeScope: "Free for non-commercial use only; paid license required for commercial use",
    paidExtensions: "Commercial product",
    maintenanceFact: "27.2.1 released on 2026-11-10.",
  },
  lightbox2: {
    shortDesc:
      "Classic attribute-driven image lightbox (now in maintenance mode; Lightbox3 recommended).",
    useCases: ["Maintaining legacy image zoom galleries"],
    lineage: "Original Lightbox v2 (marked maintenance mode on npm; Lightbox3 noted)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.12.0 published 2026-02-28; officially marked maintenance mode on npm.",
  },
  photoswipe: {
    shortDesc:
      "MIT-licensed jQuery-free image viewer excelling at mobile pinch-zoom and inertial swipe gestures.",
    useCases: ["Mobile-first EC product photos & portfolios", "High-resolution image viewers"],
    lineage: "Modern jQuery-free viewer by the same author as Magnific Popup",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "5.4.4 released on 2024-05-24.",
  },
  fancybox: {
    shortDesc:
      "Feature-rich image, video, and zoom lightbox. jQuery-free since v4, but requires a commercial license.",
    useCases: ["Commercial media galleries with paid licensing"],
    lineage: "Modern jQuery-free successor (v4–v6) to legacy jQuery Fancybox v3",
    freeScope: "Commercial sites require a paid license (verify official terms)",
    paidExtensions: "Commercial license",
    maintenanceFact: "6.1.15 released on 2026-09-08.",
  },
  lightgallery: {
    shortDesc:
      "Full-featured gallery supporting thumbnails, zoom, and video under GPLv3 or commercial dual license.",
    useCases: ["Mixed photo and video media galleries"],
    lineage: "v1 offered jQuery integration; v2/v3 are jQuery-free",
    freeScope: "Free for GPLv3-compatible OSS; commercial license required for proprietary sites",
    paidExtensions: "Commercial license",
    maintenanceFact: "3.0.0 released on 2026-10-09.",
  },
  swiper: {
    shortDesc:
      "Modern de-facto standard jQuery-free slider with mobile touch physics, rich effects, and modular bundles.",
    useCases: ["New site carousels", "E-commerce galleries", "Touch-first sliders"],
    lineage: "Modern jQuery-free slider standard",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "14.5.0 released on 2026-11-27; very active.",
  },
  splide: {
    shortDesc:
      "Lightweight, dependency-free TypeScript carousel with strong WAI-ARIA accessibility defaults.",
    useCases: ["Lightweight, accessible sliders"],
    lineage: "Modern lightweight & accessibility-focused carousel",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 4.1.4.",
  },
  flickity: {
    shortDesc:
      "Physics-based inertial-drag carousel available under GPLv3 or a paid commercial license.",
    useCases: ["Touch-drag galleries prioritizing tactile feel"],
    lineage: "By Metafizzy (also usable optionally as a jQuery plugin)",
    freeScope:
      "Free for GPLv3-compatible OSS; commercial license required for proprietary projects",
    paidExtensions: "Commercial license",
    maintenanceFact: "Stable at 3.0.0.",
  },
  gsap: {
    shortDesc:
      "Industry-leading animation engine for timeline choreography and ScrollTrigger scroll effects.",
    useCases: ["Landing page scroll choreography", "Complex multi-step timelines"],
    lineage: "By GreenSock (Standard 'no charge' license — verify terms for paid products)",
    freeScope: "Free under GSAP Standard license (check terms for resold/paid-access products)",
    paidExtensions: NONE,
    maintenanceFact: "3.15.1 released on 2026-11-04; very active.",
  },
  "animate-css": {
    shortDesc:
      "Drop-in CSS keyframe animation utility classes with built-in prefers-reduced-motion support.",
    useCases: ["Lightweight entrance & emphasis effects", "Reduced-motion-safe CSS animations"],
    lineage: "Classic pure-CSS animation library",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 4.1.1 with prefers-reduced-motion support.",
  },
  aos: {
    shortDesc:
      "Lightweight scroll-reveal library configured declaratively via data-aos HTML attributes.",
    useCases: ["Corporate & landing-page scroll reveal effects"],
    lineage: "Dedicated scroll-reveal library",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 2.3.4; simple reveals are also easy with IntersectionObserver.",
  },
  bootbox: {
    shortDesc:
      "jQuery wrapper invoking alert, confirm, and prompt dialogs via Bootstrap modals in one call.",
    useCases: ["Confirmation dialogs in Bootstrap admin panels"],
    lineage: "Bootstrap-specific dialog helper",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "6.0.4 released on 2025-05-24.",
  },
  notyf: {
    shortDesc:
      "Zero-dependency ~3KB minimal toast notification library with aria-live accessibility.",
    useCases: ["Lightweight success/error toasts", "jQuery-free migration from Toastr"],
    lineage: "Lightweight jQuery-free alternative to Toastr",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 3.10.0.",
  },
  "floating-ui": {
    shortDesc:
      "Official successor to Popper.js providing precision positioning for tooltips, popovers, and dropdowns.",
    useCases: ["Custom design-system tooltip & popover positioning"],
    lineage: "Official successor to Popper v2",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "1.8.0 released on 2026-07-11.",
  },
  tooltipster: {
    shortDesc:
      "Classic jQuery tooltip plugin supporting custom themes and interactive HTML content.",
    useCases: ["Maintaining tooltips on existing jQuery sites"],
    lineage: "Dedicated jQuery tooltip plugin",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 4.2.8 (2020).",
  },
  "tom-select": {
    shortDesc:
      "jQuery-free TypeScript fork of Selectize.js for searchable selects and multi-tag inputs.",
    useCases: ["Searchable selects & tag inputs in new apps", "jQuery-free migration from Select2"],
    lineage: "jQuery-free successor fork of Selectize.js",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.7.0 released on 2026-11-07; active.",
  },
  chosen: {
    shortDesc:
      "Long-standing simple jQuery select enhancer; Select2 or Tom Select are stronger for new builds.",
    useCases: ["Maintaining legacy select widgets"],
    lineage: "Select plugin originally by Harvest",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Largely unmaintained since 1.8.7 (2018).",
  },
  tagify: {
    shortDesc:
      "Lightweight library for tag inputs, email chips, and whitelist autocomplete (includes optional jQuery wrapper).",
    useCases: ["Hashtag inputs", "Email recipient chip fields"],
    lineage: "Modern dedicated tag-input library",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "4.39.0 released on 2026-09-24; very active.",
  },
  parsley: {
    shortDesc: "Declarative jQuery form validation configured via data-parsley-* HTML attributes.",
    useCases: ["Attribute-driven HTML form validation"],
    lineage: "Declarative form validation plugin",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 2.9.2 (2019).",
  },
  inputmask: {
    shortDesc:
      "Real-time input formatter for postal codes, phone numbers, dates, and currency masks.",
    useCases: ["Guided input formatting for phone, date, and account fields"],
    lineage: "Evolved from jQuery Inputmask to jQuery-independent support",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "5.0.10 released on 2026-07-31.",
  },
  smartwizard: {
    shortDesc:
      "jQuery multi-step wizard plugin with tabbed progress indicators (GPLv3 or commercial license).",
    useCases: ["Multi-step application forms", "Onboarding setup wizards"],
    lineage: "Classic jQuery step-wizard plugin",
    freeScope: "Free for GPLv3-compatible OSS; verify commercial license for proprietary use",
    paidExtensions: "Commercial license",
    maintenanceFact: "7.2.0 released on 2026-10-26.",
  },
  "toast-ui-calendar": {
    shortDesc:
      "MIT-licensed jQuery-free event calendar supporting month, week, day, and timezones.",
    useCases: ["Scheduling apps", "MIT comparison candidate against FullCalendar"],
    lineage: "Open-source calendar by NHN",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 2.1.3 (2022).",
  },
  tabulator: {
    shortDesc:
      "jQuery-free interactive data grid with inline editing, grouping, trees, and virtual scrolling.",
    useCases: ["Large virtual-scrolled lists", "jQuery-free migration from DataTables"],
    lineage: "Fully independent successor to legacy jQuery Tabulator",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "6.7.1 released on 2026-10-22; very active.",
  },
  tablesorter: {
    shortDesc:
      "Lightweight jQuery plugin adding client-side multi-column sorting and simple filtering to HTML tables.",
    useCases: ["Simple sortable tables without pagination"],
    lineage: "Mottie continuation fork of original tablesorter",
    freeScope: "Commercial use permitted under MIT choice",
    paidExtensions: NONE,
    maintenanceFact: "2.32.0 released on 2024-08-14.",
  },
  handsontable: {
    shortDesc:
      "Full-featured commercial spreadsheet UI (pairs with HyperFormula GPLv3/Commercial; verify licensing).",
    useCases: ["Enterprise spreadsheets under a commercial license"],
    lineage: "Commercial spreadsheet grid standard",
    freeScope:
      "Non-commercial / evaluation only; paid license key required for commercial production",
    paidExtensions: "Commercial license",
    maintenanceFact: "19.0.0 released on 2026-11-26; active — confirm license terms upfront.",
  },
  paramquery: {
    shortDesc:
      "jQuery / jQuery UI data grid and spreadsheet with EULA licensing and Free vs. Pro feature split.",
    useCases: ["Advanced grids in existing jQuery UI stacks"],
    lineage: "ParamQuery Free / Pro",
    freeScope: "Evaluation/Free and Pro editions differ; review EULA carefully",
    paidExtensions: "ParamQuery Pro",
    maintenanceFact: "11.3.0 released on 2026-10-28.",
  },
  markjs: {
    shortDesc:
      "Safely highlights matching search terms with <mark> elements without breaking HTML DOM structure.",
    useCases: ["Highlighting search hits", "In-page filter term emphasis"],
    lineage: "Ships both jQuery plugin and standalone builds",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 8.11.1.",
  },
  fusejs: {
    shortDesc:
      "Zero-dependency fuzzy search library tolerating typos for client-side instant filtering.",
    useCases: ["Static-site instant search", "Fuzzy list filtering"],
    lineage: "Standard client-side fuzzy search library",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "7.5.0 released on 2026-07-13.",
  },
  masonry: {
    shortDesc:
      "Cascading grid layout packing variable-height cards tightly (pair with imagesLoaded).",
    useCases: ["Pinterest-style photo galleries", "Variable-height article card grids"],
    lineage: "By Metafizzy (MIT; filter/sort sibling Isotope is GPLv3/Commercial)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 4.2.2; pair with imagesLoaded to avoid post-load overlap.",
  },
  isotope: {
    shortDesc:
      "Cascading layout adding animated filtering and sorting (GPLv3 or paid commercial license).",
    useCases: ["Filterable portfolio grids"],
    lineage: "Feature-rich sibling to Masonry",
    freeScope: "Free for GPLv3-compatible OSS; paid license required for commercial sites",
    paidExtensions: "Commercial license",
    maintenanceFact: "Stable at 3.0.6.",
  },
  gridstack: {
    shortDesc:
      "Drag-and-drop, resizable dashboard grid rewritten from jQuery into standalone TypeScript.",
    useCases: ["User-customizable admin dashboards"],
    lineage: "Rebuilt from legacy jQuery version into standalone TypeScript",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "14.1.1 released on 2026-11-17; very active.",
  },
  dropzone: {
    shortDesc:
      "Classic drag-and-drop multi-file uploader with image thumbnail previews (no jQuery required).",
    useCases: ["Admin image uploaders", "Attachment upload forms"],
    lineage: "Lightweight uploader standard (jQuery-free)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "6.3.5 released on 2026-09-27.",
  },
  uppy: {
    shortDesc:
      "Modular uploader supporting resumable large uploads (tus), cloud sources, and image editing.",
    useCases: ["Video & large-file uploads", "Multi-source media ingestion"],
    lineage: "Modern modular uploader by Transloadit",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "6.3.2 released on 2026-11-18.",
  },
  cropperjs: {
    shortDesc:
      "Image cropping library with aspect-ratio lock, rotation, and zoom (v2 uses Web Components).",
    useCases: ["Profile avatar cropping", "Square product thumbnail cropping"],
    lineage: "jQuery-free modern successor to jQuery Cropper (v2 Web Components)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.3.1 released on 2026-10-16.",
  },
  summernote: {
    shortDesc:
      "Lightweight jQuery WYSIWYG rich-text editor with Bootstrap and standalone Lite builds.",
    useCases: ["CMS announcements", "Internal knowledge-base editing"],
    lineage: "Classic jQuery WYSIWYG editor",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "0.9.1 released on 2024-10-09; always sanitize rendered HTML.",
  },
  trumbowyg: {
    shortDesc:
      "Ultra-lightweight jQuery WYSIWYG editor suited for simple article and comment formatting.",
    useCases: ["Lightweight CMS body editing"],
    lineage: "Lightweight jQuery rich-text editor",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.31.0 released on 2025-03-02.",
  },
  quill: {
    shortDesc: "jQuery-free rich-text editor storing structured JSON Delta content cleanly.",
    useCases: ["Modern web-app article & comment editors"],
    lineage: "Structured WYSIWYG editor standard",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.0.3 released on 2024-11-30.",
  },
  chartjs: {
    shortDesc: "Lightweight Canvas charting library for clean bar, line, and pie visualizations.",
    useCases: ["Spreadsheet-linked revenue charts", "Admin KPI dashboards"],
    lineage: "De-facto standard lightweight Canvas charting library",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "4.6.2 released on 2026-11-23; verified in Recipe B.",
  },
  echarts: {
    shortDesc:
      "Apache visualization library supporting massive datasets, composite charts, and geo maps.",
    useCases: ["Large-scale BI dashboards", "Complex multi-series charts"],
    lineage: "Apache Software Foundation project",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "6.1.0 released on 2026-05-19.",
  },
  leaflet: {
    shortDesc:
      "Mobile-friendly, lightweight interactive map library (respect tile-provider terms separately).",
    useCases: ["Store locator maps", "Event venue & logistics maps"],
    lineage: "Open-source web mapping standard",
    freeScope: "Library is free (follow map tile provider terms & attribution separately)",
    paidExtensions: NONE,
    maintenanceFact: "Stable at 1.9.4.",
  },
  "js-cookie": {
    shortDesc:
      "Official jQuery-free successor to jquery.cookie for simple reading, writing, and deleting of cookies.",
    useCases: [
      "Reading, writing & deleting cookies",
      "Optional cookie control paired with CookieConsent",
    ],
    lineage: "Official successor to carhartl/jquery-cookie (jQuery-free)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "3.0.8 released on 2026-05-29; read/write helper only (not a consent UI).",
  },
  klaro: {
    shortDesc:
      "Open-source Consent Management Platform supporting per-service consent and deferred scripts.",
    useCases: ["Multilingual per-service consent management"],
    lineage: "Open-source CMP by KIProtect",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "0.7.21 released on 2024-03-26.",
  },
  smartmenus: {
    shortDesc: "Keyboard-accessible, responsive multi-level navigation menu plugin for jQuery.",
    useCases: ["Large corporate multi-tier global navigation"],
    lineage: "Classic jQuery multi-level menu plugin",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "1.x stable alongside 2.0 development.",
  },
  nouislider: {
    shortDesc:
      "Zero-dependency, lightweight multi-handle range slider with full touch and keyboard support.",
    useCases: ["jQuery-free price range filters", "Multi-point numeric inputs"],
    lineage: "Leading jQuery-free alternative to ion.rangeSlider",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "15.8.1 released on 2024-06-21.",
  },
  spectrum: {
    shortDesc: "jQuery color picker supporting custom palettes and RGBA alpha transparency.",
    useCases: ["Theme color pickers", "RGBA alpha color selection"],
    lineage: "Community continuation of bgrins/spectrum",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 2.0.10; native <input type='color'> suffices for simple picks.",
  },
  papaparse: {
    shortDesc:
      "Fast, RFC-compliant CSV parser/serializer safely handling quotes, commas, newlines, and UTF-8.",
    useCases: ["Spreadsheet CSV import/export", "Bulk data ingestion"],
    lineage: "Standard browser/Node CSV library",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "5.7.1 released on 2026-11-11; verified in Recipe B.",
  },
  imagesloaded: {
    shortDesc:
      "Detects when all images inside a container finish loading to prevent Masonry or slider layout shifts.",
    useCases: ["Triggering Masonry relayout after images load"],
    lineage: "By Metafizzy (standard companion to Masonry)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 5.0.0.",
  },
};
