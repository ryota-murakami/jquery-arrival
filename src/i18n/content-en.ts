import type {
  Category,
  ComparisonGuide,
  GlossaryTerm,
  LearningPath,
  RecipeSummary,
  UiPart,
} from "../data/types";
import type { Locale } from "./ui";

export const CATEGORIES_EN: Record<
  string,
  Pick<Category, "shortDesc" | "whenNeeded" | "typicalChoices" | "selectionCriteria">
> = {
  "core-plugins": {
    shortDesc:
      "jQuery core, jQuery UI, Migrate, and safe plugin initialization, update, and teardown.",
    whenNeeded:
      "When maintaining existing jQuery codebases or managing plugin lifecycles without leaks.",
    typicalChoices: ["jQuery 3.8 / 4.1", "jQuery UI", "jQuery Migrate"],
    selectionCriteria: [
      "Most classic plugins assume jQuery 3.x; test compatibility thoroughly before upgrading to 4.x.",
      "Slim builds drop Ajax and Effects — verify plugin dependencies before choosing slim.",
    ],
  },
  "ui-frameworks": {
    shortDesc: "Complete UI frameworks bundling grid systems, components, and JS behaviors.",
    whenNeeded:
      "When building admin panels, internal tools, or landing pages with a cohesive design system.",
    typicalChoices: ["Bootstrap", "Materialize", "Fomantic UI", "Foundation for Sites", "UIkit"],
    selectionCriteria: [
      "Verify generational differences: Bootstrap 4 requires jQuery, while Bootstrap 5 does not.",
      "Distinguish Dogfalo Materialize 1.0 from the community fork (@materializecss/materialize).",
    ],
  },
  "css-frameworks": {
    shortDesc: "Pure CSS layout and component foundations with zero bundled JavaScript.",
    whenNeeded:
      "When pairing lightweight CSS styling with minimal custom JS or jQuery only where needed.",
    typicalChoices: ["Bulma", "Pure CSS", "Spectre.css", "Skeleton", "Milligram"],
    selectionCriteria: [
      "Bulma is CSS-only and NOT a jQuery plugin; modal/tab toggles must be wired in JS or jQuery.",
      "Balance class-naming ergonomics against bundle footprint.",
    ],
  },
  "enterprise-suites": {
    shortDesc: "Commercial-oriented integrated UI suites with grids, schedulers, and pivot tables.",
    whenNeeded:
      "When enterprise systems require complex data widgets and vendor-backed support under one roof.",
    typicalChoices: ["jQuery EasyUI", "jQWidgets", "Kendo UI for jQuery", "DevExtreme"],
    selectionCriteria: [
      "Confirm per-seat commercial license terms and free-tier boundaries before adopting.",
      "Evaluate long-term maintenance guarantees and theme consistency across widgets.",
    ],
  },
  "lightbox-gallery": {
    shortDesc: "Overlay viewers that zoom images, videos, and inline media from thumbnails.",
    whenNeeded:
      "When product photography, real-estate listings, or portfolios need high-resolution inspection.",
    typicalChoices: ["Lightbox2", "Magnific Popup", "Fancybox", "lightGallery", "PhotoSwipe"],
    selectionCriteria: [
      "Choose PhotoSwipe or lightGallery when pinch-zoom and touch swipe gestures are essential.",
      "Always verify commercial license terms (MIT vs. paid commercial license).",
    ],
  },
  "carousel-slider": {
    shortDesc: "Horizontal slide or fade switchers for image galleries, banners, and cards.",
    whenNeeded: "When synchronizing EC product thumbnails, hero banners, or compact card lists.",
    typicalChoices: [
      "Slick",
      "Owl Carousel",
      "bxSlider",
      "FlexSlider",
      "Flickity",
      "Swiper",
      "Splide",
    ],
    selectionCriteria: [
      "For greenfield projects, dependency-free Swiper or Splide are strong; Slick remains common in legacy maintenance.",
      "Always provide a pause control for autoplay and respect prefers-reduced-motion.",
    ],
  },
  "animation-scroll": {
    shortDesc: "Entrance transitions, easing curves, timeline choreography, and scroll triggers.",
    whenNeeded:
      "When conveying state transitions or adding visual rhythm to editorial landing pages.",
    typicalChoices: ["jQuery Effects", "jQuery Easing", "GSAP", "Animate.css", "AOS", "Velocity"],
    selectionCriteria: [
      "CSS transitions suffice for simple fades and slides.",
      "Use GSAP for complex timelines and IntersectionObserver or AOS for scroll reveals.",
    ],
  },
  "modal-dialog": {
    shortDesc: "Blocking confirmation dialogs and foreground input modals.",
    whenNeeded:
      "When confirming destructive actions or collecting focused input without leaving the page.",
    typicalChoices: [
      "Native <dialog>",
      "SweetAlert2",
      "jQuery UI Dialog",
      "Bootbox",
      "jquery-modal",
    ],
    selectionCriteria: [
      "Native HTML <dialog> with showModal() handles focus trapping, Esc dismissal, and ::backdrop out of the box.",
      "Use SweetAlert2 when you need Promise-based async confirmations and rich status icons.",
    ],
  },
  "toast-notification": {
    shortDesc: "Non-blocking transient alerts for saves, copies, and background errors.",
    whenNeeded:
      "When reporting async outcomes ('Saved', 'Deleted') without interrupting user flow.",
    typicalChoices: ["Toastr", "Notyf", "NOTY", "PNotify", "jQuery Toast Plugin"],
    selectionCriteria: [
      "Never rely solely on auto-dismissing toasts for critical errors or mandatory confirmations.",
      "Verify screen-reader support via aria-live='polite'.",
    ],
  },
  "tooltip-popover": {
    shortDesc: "Floating hints on hover/focus (Tooltip) and interactive panels on click (Popover).",
    whenNeeded:
      "When icon buttons need short labels or floating panels need viewport collision flipping.",
    typicalChoices: ["Tippy.js", "Floating UI", "Tooltipster", "qTip2", "jQuery UI Tooltip"],
    selectionCriteria: [
      "Use Tooltip for short read-only hints and Popover for interactive links or buttons.",
      "Ensure automatic viewport flipping and keyboard focus support.",
    ],
  },
  "select-tag-autocomplete": {
    shortDesc: "Searchable dropdowns, multi-tag selectors, and asynchronous option pickers.",
    whenNeeded: "When forms have dozens of options, tag entry, or remote AJAX search suggestions.",
    typicalChoices: [
      "Select2",
      "Tom Select",
      "Chosen",
      "Selectize",
      "Tagify",
      "jQuery UI Autocomplete",
    ],
    selectionCriteria: [
      "For 10 or fewer single-choice options, native <select> offers better mobile ergonomics.",
      "Select2 is the jQuery standard; Tom Select is the leading jQuery-free alternative.",
    ],
  },
  "form-validation-wizard": {
    shortDesc: "Client-side validation rules, input masking, and multi-step form wizards.",
    whenNeeded:
      "When signup, checkout, or admin forms need immediate feedback and step-by-step guidance.",
    typicalChoices: [
      "jQuery Validation",
      "Parsley",
      "Inputmask",
      "jQuery Mask Plugin",
      "Smart Wizard",
    ],
    selectionCriteria: [
      "HTML5 constraint validation covers basic required/email/min/max; add plugins for cross-field rules and unified styling.",
      "Client-side validation improves UX only and never replaces server-side validation.",
    ],
  },
  "date-time-range": {
    shortDesc: "Form inputs for selecting single dates, timestamps, or start-to-end ranges.",
    whenNeeded:
      "When filtering by date ranges, scheduling timestamps, or unifying cross-browser date UI.",
    typicalChoices: [
      "Date Range Picker",
      "flatpickr",
      "jQuery UI Datepicker",
      "bootstrap-datepicker",
      "Tempus Dominus",
    ],
    selectionCriteria: [
      "Native <input type='date'> is lightest when single-date OS UI differences are acceptable.",
      "Use Date Range Picker for preset ranges (Last 7 Days, This Month) and flatpickr for lightweight flexibility.",
    ],
  },
  "calendar-scheduler": {
    shortDesc: "Month, week, and day schedule views for visualizing and editing events.",
    whenNeeded: "When managing room bookings, appointments, or team schedules along a time axis.",
    typicalChoices: ["FullCalendar", "TOAST UI Calendar"],
    selectionCriteria: [
      "Choose Datepicker for selecting form dates; choose Calendar for plotting and editing events.",
      "Check whether resource timelines require paid commercial add-ons.",
    ],
  },
  "table-datagrid": {
    shortDesc: "Interactive data tables with sorting, search, pagination, and column controls.",
    whenNeeded:
      "When displaying order lists, customer directories, or audit logs with dozens to thousands of rows.",
    typicalChoices: ["DataTables", "Tabulator", "tablesorter", "free-jqGrid", "Guriddo jqGrid"],
    selectionCriteria: [
      "DataTables is the jQuery admin standard; Tabulator excels in jQuery-free stacks.",
      "Switch to server-side pagination once datasets exceed a few thousand rows.",
    ],
  },
  spreadsheet: {
    shortDesc:
      "Browser spreadsheet grids with cell editing, range selection, formulas, and clipboard.",
    whenNeeded:
      "When building sales plans, quote sheets, or bulk data entry workflows like Excel/Sheets.",
    typicalChoices: ["Jspreadsheet CE", "Handsontable", "ParamQuery"],
    selectionCriteria: [
      "Separate Community vs. Pro licenses and check formula-engine licensing independently.",
      "Treat CSV as value-only exchange; persist formulas and formatting separately in JSON.",
    ],
  },
  "search-query-builder": {
    shortDesc: "Nested AND/OR rule builders, DOM-safe keyword highlighting, and client filtering.",
    whenNeeded:
      "When building advanced search modals, audience segmenters, or multi-condition admin filters.",
    typicalChoices: [
      "jQuery QueryBuilder",
      "DataTables SearchBuilder",
      "mark.js",
      "Fuse.js",
      "List.js",
    ],
    selectionCriteria: [
      "Share one canonical Search AST between basic forms and nested query builders.",
      "Pair with a server-side search engine for full morphological analysis on large datasets.",
    ],
  },
  "tree-dnd": {
    shortDesc: "Collapsible hierarchical trees and drag-and-drop list or board reordering.",
    whenNeeded:
      "When managing folder trees, category hierarchies, kanban boards, or manual sort order.",
    typicalChoices: ["jsTree", "Fancytree", "SortableJS", "jQuery UI Sortable", "Dragula"],
    selectionCriteria: [
      "Use jsTree for hierarchical selection and touch-friendly SortableJS for reordering lists/cards.",
      "Provide keyboard reordering alternatives for accessibility.",
    ],
  },
  "layout-masonry": {
    shortDesc:
      "Variable-height masonry grids, animated filtering, and resizable dashboard widgets.",
    whenNeeded: "When arranging uneven gallery cards or user-customizable dashboard panels.",
    typicalChoices: ["Masonry", "Isotope", "imagesLoaded", "MixItUp", "Muuri", "GridStack"],
    selectionCriteria: [
      "Use CSS Grid for uniform rows; combine imagesLoaded with Masonry to prevent overlap.",
      "Note that Isotope and MixItUp require paid licenses for commercial use.",
    ],
  },
  "upload-image": {
    shortDesc: "Drag-and-drop file uploaders, progress bars, and client-side image croppers.",
    whenNeeded: "When handling avatar cropping or multi-file batch uploads with progress feedback.",
    typicalChoices: ["Dropzone", "FilePond", "Uppy", "jQuery File Upload", "Cropper.js", "Jcrop"],
    selectionCriteria: [
      "Always enforce MIME type, size, and storage safety on the server in addition to client checks.",
      "Use Cropper.js for cropping and Uppy for resumable/chunked uploads.",
    ],
  },
  "rich-text-editor": {
    shortDesc: "WYSIWYG editors for headings, formatting, links, and embedded media.",
    whenNeeded: "When powering CMS announcements, internal wikis, or rich email composers.",
    typicalChoices: ["Summernote", "Trumbowyg", "Quill", "TinyMCE", "CKEditor"],
    selectionCriteria: [
      "Always sanitize rendered HTML on the server/output side to prevent XSS.",
      "Choose Trumbowyg or Summernote for lightweight jQuery setups, or Quill for structured Delta output.",
    ],
  },
  "charts-maps": {
    shortDesc: "Interactive bar/line/pie charts and tile-based geographic maps.",
    whenNeeded: "When building revenue dashboards, spreadsheet-linked charts, or store locators.",
    typicalChoices: ["Chart.js", "Apache ECharts", "Leaflet", "Flot", "jQuery Sparklines"],
    selectionCriteria: [
      "Chart.js is lightweight for standard charts; ECharts handles massive datasets and complex series.",
      "Leaflet is straightforward for open-source maps — check your tile provider's usage policy.",
    ],
  },
  "cookie-consent": {
    shortDesc: "Cookie read/write helpers and consent UI with category-based script gating.",
    whenNeeded:
      "When analytics or marketing scripts must remain blocked until explicit user consent.",
    typicalChoices: ["vanilla-cookieconsent", "Klaro", "js-cookie"],
    selectionCriteria: [
      "Keep cookie read/write utilities (js-cookie) distinct from consent UI and execution gating.",
      "Verify that declining or revoking consent actually stops optional features, not just hides the banner.",
    ],
  },
  navigation: {
    shortDesc: "Breadcrumbs, tabs, accordions, pagination, mega-menus, and mobile drawers.",
    whenNeeded: "When guiding users through deep information architectures without losing context.",
    typicalChoices: [
      "Native HTML/CSS (<details>, ARIA)",
      "Bootstrap Nav/Tabs",
      "SmartMenus",
      "mmenu",
    ],
    selectionCriteria: [
      "Native HTML/CSS (<nav><ol>, <details>, ARIA tabs) covers most breadcrumbs, accordions, and tabs.",
      "Reach for dedicated plugins only for multi-level mega-menus or complex mobile drawers.",
    ],
  },
  "inputs-range-color": {
    shortDesc: "Dual-handle range sliders, color pickers, and star-rating controls.",
    whenNeeded: "When filtering min/max price ranges, picking theme colors, or capturing ratings.",
    typicalChoices: ["ion.rangeSlider", "noUiSlider", "Spectrum"],
    selectionCriteria: [
      "Native <input type='range'> and <input type='color'> handle single-value inputs.",
      "Use ion.rangeSlider or noUiSlider for dual-handle min/max range filtering.",
    ],
  },
  utilities: {
    shortDesc: "Lazy loading, sticky positioning, keyword highlighting, and UX helpers.",
    whenNeeded:
      "When improving perceived performance, search readability, and keyboard ergonomics.",
    typicalChoices: ["loading='lazy' / IntersectionObserver", "CSS position: sticky", "mark.js"],
    selectionCriteria: [
      "Prefer native loading='lazy' and CSS position: sticky before adding JS libraries.",
      "Weigh infinite scroll carefully against pagination for footer reachability and URL restore.",
    ],
  },
};

export const RECIPES_EN: Record<
  string,
  Omit<RecipeSummary, "id" | "slug" | "badge" | "difficulty" | "demoId"> & { badgeLabel: string }
> = {
  "advanced-search": {
    title: "X / Twitter-Style Advanced Search",
    subtitle:
      "Shared Search AST · Dark Modal Basic Form · jQuery QueryBuilder Nested Rules · URL Restore",
    badgeLabel: "Flagship Recipe",
    summary:
      "An interactive multi-condition search app filtering 55 multilingual mock posts by words (AND / exact phrase / OR / exclude), hashtags, language, author/mentions, date range, reply/link filters, and engagement minimums.",
    librariesUsed: [
      {
        name: "jQuery",
        role: "Modal toggling, delegated events, form & URL state sync",
        version: "3.8.0",
      },
      {
        name: "Select2",
        role: "Searchable dropdowns for language, author, and hashtags",
        version: "4.2.0",
      },
      {
        name: "Date Range Picker",
        role: "Start-to-end date range selection with presets",
        version: "4.0.2",
      },
      {
        name: "DataTables",
        role: "Sortable, paginated result table with match counts",
        version: "3.1.6",
      },
      {
        name: "jQuery QueryBuilder",
        role: "Nested AND/OR rule builder in Advanced mode",
        version: "3.0.0",
      },
    ],
    sharedDataDescription:
      "55 deterministic mock posts (Japanese, English, Korean; author, mentions, hashtags, ISO date, reply/link flags, likes/reposts) paired with a shared SearchQueryAST supporting AND/OR/NOT.",
    eventFlow: [
      "Inputs from either the dark basic modal or QueryBuilder normalize into one shared SearchQueryAST.",
      "A single evaluator derives (1) query preview text, (2) removable filter chips, (3) filtered posts, and (4) URL query string (?q=...).",
      "Removing chips, resetting, restoring saved presets, or loading a shared URL all mutate the AST and resync form, preview, and DataTables.",
    ],
    pitfalls: [
      "Never maintain separate filter logic for basic vs. advanced views; always evaluate through the shared AST so counts and previews match.",
      "When nested OR groups cannot be represented in the basic form, preserve the AST and warn before overwriting rather than silently dropping rules.",
      "Compare end dates inclusively (YYYY-MM-DD) so posts created on the end date are never excluded.",
    ],
    productionAdditions: [
      "Combine with morphological tokenization (e.g. Kuromoji/MeCab) or a search engine (Elasticsearch/OpenSearch/Meilisearch) and server-side pagination.",
      "Persist long query states server-side behind short shareable IDs when URLs exceed safe length limits.",
    ],
    boundaryNote:
      "Educational local search inspired by X. It does not connect to the X API or implement full X query syntax or Japanese morphological analysis; terms are split on whitespace and matched case-insensitively.",
    acceptanceCriteria: [
      "AND, OR, exclude, exact phrase, hashtag, language, author, mention, inclusive date range, reply/link, and min-engagement filters return exact expected post IDs.",
      "Zero matches, inverted date ranges (start > end), and negative numeric inputs display clear validation errors.",
      "Saved presets and URL restoration keep form inputs, query preview, chips, and table rows in sync.",
      "Nested QueryBuilder groups remain intact when switching back to the basic modal and show an overwrite warning.",
    ],
    tryItTasks: [
      "Enter `jQuery` in 'All of these words' and `legacy` in 'None of these words' to watch match counts update.",
      "Save a condition, reset the form, and restore via saved presets or the copied URL.",
      "Create a nested OR group in the QueryBuilder tab, then open the basic modal to verify complex-AST protection.",
    ],
  },
  "spreadsheet-app": {
    title: "Google Sheets-Style Sales Plan Spreadsheet",
    subtitle:
      "Jspreadsheet CE + Safe Formula Parser + Live Chart.js + Safe CSV Round-Trip + Undo/Redo",
    badgeLabel: "Flagship Recipe",
    summary:
      "A browser spreadsheet mini-app with row/column headers, range selection, multi-cell copy/paste, row add/delete, live formulas (=D1*E1, =SUM(...)), reactive Chart.js chart, Undo/Redo, safe CSV import/export, and localStorage persistence.",
    librariesUsed: [
      {
        name: "Jspreadsheet CE",
        role: "Spreadsheet grid, cell types, range selection, clipboard, Undo/Redo (wired to safe formula parser)",
        version: "5.0.4",
      },
      {
        name: "Chart.js",
        role: "Reactive category revenue bar chart updated live on every cell edit",
        version: "4.6.2",
      },
      {
        name: "PapaParse",
        role: "RFC-compliant CSV import/export handling quotes, commas, newlines, and multilingual text",
        version: "5.7.1",
      },
      {
        name: "jQuery",
        role: "Toolbar controls, localStorage JSON save/restore, and KPI summary updates",
        version: "3.8.0",
      },
    ],
    sharedDataDescription:
      "A 2D sales-plan array (SKU, Category, Product, Qty, Unit Price, Subtotal formula, Launch Date, Status). JSON persistence retains formulas; CSV is strictly separated for value exchange.",
    eventFlow: [
      "Cell edits, paste, row add/delete, and Undo/Redo trigger Jspreadsheet CE onchange / oninsertrow / ondeleterow hooks.",
      "A custom recursive-descent parser (window.formula) recalculates cell references, arithmetic, comparisons, IF, and SUM without eval or new Function.",
      "jQuery handlers recompute KPI totals (qty, revenue, rows), refresh the Chart.js bar chart, and persist JSON to localStorage.",
    ],
    pitfalls: [
      "Unlike Handsontable (commercial evaluation license), HyperFormula (GPLv3), or ParamQuery (EULA), Jspreadsheet CE is MIT and requires no license key, though Pro features (direct .xlsx export, multi-sheet styling) are excluded.",
      "Neutralize CSV cells starting with =, +, -, or @ on import/export to prevent CSV formula injection.",
      "Recompute KPIs and category charts after every row insertion or deletion.",
    ],
    productionAdditions: [
      "Real-time collaboration (CRDT/OT), authentication, cloud sync, RBAC permissions, and audit logs require a backend.",
      "Add ExcelJS or similar if formatted .xlsx exports with live Excel formulas are required.",
    ],
    boundaryNote:
      "Does not include Google Sheets integration, real-time collaboration, authentication, or cloud sync. CSV exchanges values only; use JSON local save to retain formulas.",
    acceptanceCriteria: [
      "Editing quantity or unit price immediately recalculates subtotals, KPI cards, and the Chart.js chart.",
      "Undo / Redo reverts and reapplies edits cleanly.",
      "Reloading after local save restores data and formulas; Reset restores the sample dataset.",
      "CSV export/import round-trips quotes, commas, newlines, and Japanese text safely without executing injected formulas.",
      "Adding or deleting rows keeps KPIs and charts accurate.",
    ],
    tryItTasks: [
      "Edit any row's quantity or unit price and observe the subtotal cell, total revenue KPI, and bar chart update together.",
      "Press Ctrl+Z (Undo) and Ctrl+Y (Redo) to verify history state.",
      "Export CSV, delete a row, and re-import from the CSV preview to verify lossless restoration.",
    ],
  },
  "order-admin": {
    title: "Order & Customer Admin Panel",
    subtitle: "DataTables + Select2 + flatpickr + jQuery Validation + Toastr",
    badgeLabel: "Practical Recipe",
    summary:
      "An operational admin screen combining multi-criteria filters, order creation/editing, cross-field validation, KPI summaries, multi-row bulk status updates, and localStorage persistence.",
    librariesUsed: [
      { name: "DataTables", role: "Searchable, sortable, paginated order table", version: "3.1.6" },
      { name: "Select2", role: "Searchable customer and status selectors", version: "4.2.0" },
      { name: "flatpickr", role: "Consistent order date picker", version: "4.6.13" },
      {
        name: "jQuery Validation",
        role: "Required, numeric, and email validation",
        version: "1.22.1",
      },
      {
        name: "Toastr",
        role: "Toast feedback for create, update, and bulk actions",
        version: "2.1.4",
      },
    ],
    sharedDataDescription:
      "Mock corporate customer and order records (Order ID, Customer, Owner, Order Date, Amount, Status).",
    eventFlow: [
      "Changing top filters triggers a custom DataTables search redraw and updates KPI summary cards.",
      "Submitting the form runs jQuery Validation, updates the backing array, saves to localStorage, redraws DataTables, and fires Toastr.",
      "Selecting checkboxes across pages applies bulk status updates (e.g. Mark Shipped) via DataTables search-applied selection.",
    ],
    pitfalls: [
      "Delegate row-button clicks on the table parent (.on('click', '.btn-edit', ...)) so buttons keep working on page 2+ after DataTables redraws.",
      "Avoid registering duplicate $.fn.dataTable.ext.search callbacks on re-initialization.",
    ],
    productionAdditions: [
      "Optimistic locking (version/updatedAt checks), role-based access control, server-side pagination, and audit trails.",
    ],
    boundaryNote:
      "Frontend educational implementation persisting mock records to browser localStorage only.",
    acceptanceCriteria: [
      "Combined filters and KPI totals stay synchronized.",
      "Invalid form submissions are blocked with inline validation errors.",
      "Created, edited, and bulk-updated records persist across reloads.",
    ],
    tryItTasks: [
      "Submit an empty or negative amount to inspect jQuery Validation inline errors.",
      "Check multiple rows and run the bulk status update action.",
    ],
  },
  "booking-calendar": {
    title: "Meeting Room & Studio Booking Calendar",
    subtitle: "FullCalendar + flatpickr + Select2 + Modal + jQuery Validation",
    badgeLabel: "Practical Recipe",
    summary:
      "A scheduling app with month/week views, new booking creation, event detail inspection, drag/resize rescheduling, same-room overlap detection, and localStorage persistence.",
    librariesUsed: [
      {
        name: "FullCalendar",
        role: "Month/week calendar rendering, event clicks, drag & resize",
        version: "6.1.17",
      },
      { name: "flatpickr", role: "Booking date and start/end time pickers", version: "4.6.13" },
      { name: "Select2", role: "Room and equipment selection", version: "4.2.0" },
      {
        name: "jQuery Validation",
        role: "Required checks and start < end validation",
        version: "1.22.1",
      },
    ],
    sharedDataDescription: "Mock room booking list (ID, Title, Room, Start, End, Organizer).",
    eventFlow: [
      "Clicking a calendar date or 'New Booking' opens the modal with Select2 and flatpickr.",
      "Submission checks same-room overlap (startA < endB && startB < endA) and blocks conflicting bookings.",
      "Dragging or resizing events (eventDrop / eventResize) runs the same conflict validator and calls info.revert() on collision.",
    ],
    pitfalls: [
      "Initialize Select2 and flatpickr once and update values on open instead of re-initializing on every modal open.",
      "Client-side conflict checks assist single-user UX only; production multi-user booking requires database-level locking/constraints.",
    ],
    productionAdditions: [
      "Server-side transactional locking, UTC timezone normalization, and reminder notifications.",
    ],
    boundaryNote:
      "Overlap detection and storage run locally in browser localStorage. Concurrent multi-user exclusivity must be enforced server-side in production.",
    acceptanceCriteria: [
      "New bookings appear immediately on the calendar and survive reloads.",
      "Overlapping bookings for the same room are blocked on both form submit and drag/resize.",
      "Clicking an event opens details with edit and delete controls.",
    ],
    tryItTasks: [
      "Attempt to book an overlapping slot in the same room and verify the conflict warning.",
      "Switch to week view (timeGridWeek) and drag an event to a new time slot.",
    ],
  },
  "ec-product": {
    title: "E-Commerce Product Detail Page",
    subtitle: "Slick Carousel + Magnific Popup + Select2 + Quantity Stepper + Toastr",
    badgeLabel: "Practical Recipe",
    summary:
      "An e-commerce product detail UI combining main/thumbnail carousel sync, Lightbox zoom, color/size SKU stock & price updates, quantity validation, cart state, and Toastr feedback.",
    librariesUsed: [
      {
        name: "Slick Carousel",
        role: "Two-way asNavFor sync between main photo and thumbnails",
        version: "1.8.1",
      },
      {
        name: "Magnific Popup",
        role: "Lightbox zoom and keyboard-navigable gallery",
        version: "1.2.0",
      },
      { name: "Select2", role: "Color/size variant selector with stock badges", version: "4.2.0" },
      {
        name: "Toastr",
        role: "Instant feedback for cart additions and stock limits",
        version: "2.1.4",
      },
    ],
    sharedDataDescription:
      "Mock drip-kettle product (4 SVG visuals, color x size SKU pricing & inventory, local cart state).",
    eventFlow: [
      "Clicking thumbnails or swiping the main slider keeps both Slick instances synchronized.",
      "Clicking the zoom button launches Magnific Popup with Esc and arrow-key navigation.",
      "Switching variants updates SKU price and stock, disables Add to Cart when out of stock, and updates cart count + Toastr on add.",
    ],
    pitfalls: [
      "Slick's infinite: true mode injects .slick-cloned slides — exclude .slick-cloned from Magnific Popup's delegate selector to avoid duplicate gallery items.",
      "Always pair autoplay with a pause control and prefers-reduced-motion support.",
    ],
    productionAdditions: [
      "Real-time server inventory reservation, checkout payment integration, and Schema.org Product structured data.",
    ],
    boundaryNote: "All product SKUs, stock counts, and cart totals are mock local state.",
    acceptanceCriteria: [
      "Main image and thumbnails stay synchronized; Lightbox supports arrow keys and Esc.",
      "Variant changes update price/stock and block additions for out-of-stock SKUs.",
      "Adding to cart updates item count, subtotal, and Toastr notification.",
    ],
    tryItTasks: [
      "Switch thumbnails, open the Lightbox zoom, and navigate with Left/Right/Esc keys.",
      "Select an out-of-stock variant to verify the Add to Cart button disables.",
    ],
  },
  "cookie-consent": {
    title: "Cookie Consent Banner & Feature Gating",
    subtitle: "vanilla-cookieconsent + js-cookie + Category-Gated Dummy Execution Log",
    badgeLabel: "Practical Recipe",
    summary:
      "A privacy consent recipe separating Necessary, Analytics, and Marketing categories, proving via live logs that optional features stay blocked before consent or after rejection and can be reconfigured anytime.",
    librariesUsed: [
      {
        name: "vanilla-cookieconsent",
        role: "Consent banner, preferences modal, and per-category consent callbacks",
        version: "3.3.0",
      },
      {
        name: "js-cookie",
        role: "Reading, writing, and deleting necessary vs. optional cookies",
        version: "3.0.8",
      },
      {
        name: "jQuery",
        role: "Dummy analytics/marketing trigger UI and live execution log",
        version: "3.8.0",
      },
    ],
    sharedDataDescription:
      "Consent category state (necessary: always on, analytics: optional, marketing: optional) and dummy event log.",
    eventFlow: [
      "Initially, analytics and marketing are unconsented; triggering dummy events logs 'Blocked' and writes no optional cookies.",
      "Choosing Reject All, Accept All, or Custom Preferences fires onConsent / onChange and enables only consented categories.",
      "Revoking a category deletes its demo cookies via js-cookie; users can reopen preferences anytime.",
    ],
    pitfalls: [
      "Simply hiding a banner DOM node is not consent management — optional scripts and cookie writes must be gated on consent state.",
      "Do not confuse js-cookie (cookie read/write utility) with CookieConsent (consent UI and gating layer).",
    ],
    productionAdditions: [
      "Jurisdiction-specific legal copy (GDPR, ePrivacy, APPI), consent audit logging, and Google Consent Mode v2 integration.",
    ],
    boundaryNote:
      "No real analytics or advertising requests leave the browser. Dummy triggers and live logs illustrate category gating locally.",
    acceptanceCriteria: [
      "Dummy analytics and marketing triggers remain blocked before consent and after rejection.",
      "Allowing only analytics permits analytics events while continuing to block marketing.",
      "Reopening preferences updates and persists consent choices across reloads.",
    ],
    tryItTasks: [
      "Click 'Reject All', then trigger the dummy analytics event to confirm it is blocked.",
      "Reopen Cookie Settings, enable Analytics only, save, and verify Analytics runs while Marketing stays blocked.",
    ],
  },
};

export const UI_PARTS_EN: Record<
  string,
  Pick<
    UiPart,
    | "aliases"
    | "summary"
    | "whenToUse"
    | "nativeSufficientWhen"
    | "pluginNeededWhen"
    | "similarPartsDiff"
  >
> = {
  select: {
    aliases: ["Dropdown", "Searchable Select", "Tag Input", "Combobox", "Select2"],
    summary:
      "Enhanced select control adding keyword filtering, multi-tag chips, and async option loading.",
    whenToUse:
      "Search forms and admin panels with 15+ options such as regions, languages, assignees, or tags.",
    nativeSufficientWhen:
      "10 or fewer single-choice options. Native <select> uses ergonomic OS pickers on mobile with built-in accessibility.",
    pluginNeededWhen:
      "When you need incremental search inside options, multi-tag chips, AJAX remote loading, or custom option markup.",
    similarPartsDiff:
      "Autocomplete focuses on free-text suggestions; searchable selects (like Select2) focus on choosing from defined options.",
  },
  lightbox: {
    aliases: ["Image Zoom", "Lightbox", "Gallery Overlay", "Lightbox2", "Magnific Popup"],
    summary:
      "Overlay viewer that dims the page and displays full-resolution images from thumbnails.",
    whenToUse: "Product photos, architectural showcases, and galleries requiring close inspection.",
    nativeSufficientWhen:
      "Opening a single static image in a modal can be built with native <dialog> and a few lines of JS.",
    pluginNeededWhen:
      "When you need prev/next gallery navigation, captions, keyboard controls (Left/Right/Esc), pinch-zoom, or swipe.",
    similarPartsDiff:
      "Modals handle general dialogs and forms; Lightboxes specialize in viewing images and media galleries.",
  },
  carousel: {
    aliases: ["Slider", "Carousel", "Slideshow", "Horizontal Scroller", "Slick", "Swiper"],
    summary: "Switches through multiple images or cards horizontally or via fade transitions.",
    whenToUse:
      "E-commerce product galleries with thumbnail sync, hero promos, and compact card strips.",
    nativeSufficientWhen:
      "Simple horizontal card scrolling works cleanly with CSS Scroll Snap (scroll-snap-type: x mandatory) and zero JS.",
    pluginNeededWhen:
      "When you need main/thumbnail two-way sync, infinite looping, responsive slide counts, or pauseable autoplay.",
    similarPartsDiff:
      "Lightbox zooms media in an overlay; Carousel cycles media inline. Product pages often combine both.",
  },
  modal: {
    aliases: ["Modal", "Dialog", "Popup", "Confirm Dialog", "SweetAlert2"],
    summary:
      "Foreground window that locks background interaction for confirmations, forms, or detail views.",
    whenToUse: "Delete confirmations, advanced search forms, and booking detail editors.",
    nativeSufficientWhen:
      "Native HTML <dialog> with showModal() provides focus trapping, Esc closing, and ::backdrop out of the box.",
    pluginNeededWhen:
      "When you need Promise-based async confirm flows, animated status icons, multi-step dialogs, or legacy browser support.",
    similarPartsDiff:
      "Modals demand user action and block the page; Toasts report outcomes passively without blocking.",
  },
  toast: {
    aliases: ["Toast", "Snackbar", "Notification", "Flash Message", "Toastr"],
    summary:
      "Brief corner notification that confirms async results (saved, added to cart, error) and auto-dismisses.",
    whenToUse: "Post-save confirmations, cart updates, and bulk-action status feedback.",
    nativeSufficientWhen:
      "A single toast type can be built in ~30 lines with position: fixed, CSS transitions, and aria-live.",
    pluginNeededWhen:
      "When you want stacked queues, progress bars, pause-on-hover, and consistent severity styles (success/info/warning/error).",
    similarPartsDiff:
      "Toasts vanish automatically; never rely on them alone for critical errors or mandatory confirmations.",
  },
  "tooltip-popover": {
    aliases: ["Tooltip", "Popover", "Floating Hint", "Hover Card", "Tippy.js"],
    summary:
      "Floating hints triggered on hover/focus (Tooltip) or interactive panels triggered on click (Popover).",
    whenToUse: "Icon button labels, field help hints, and contextual mini-menus.",
    nativeSufficientWhen:
      "Basic text hints work with the HTML title attribute, CSS ::after, or the native HTML Popover API.",
    pluginNeededWhen:
      "When you need reliable viewport collision flipping, scroll tracking, rich HTML, and touch-device handling.",
    similarPartsDiff:
      "Tooltips show short read-only text; Popovers hold richer content including headings, links, or buttons.",
  },
  datepicker: {
    aliases: ["Date Input", "Datepicker", "Date Range Picker", "flatpickr"],
    summary:
      "Form control that pops open a calendar to pick a single date, time, or start-to-end range.",
    whenToUse: "Search date filters, reservation timestamps, and report date ranges.",
    nativeSufficientWhen:
      "Single-date fields where OS-native UI differences are acceptable work best with <input type='date'>.",
    pluginNeededWhen:
      "When you need start-to-end ranges, quick presets (Last 7 Days, This Month), disabled weekdays, or uniform cross-browser UI.",
    similarPartsDiff:
      "Datepickers input date values into forms; Calendars display and edit multiple events on a schedule.",
  },
  calendar: {
    aliases: ["Calendar", "Scheduler", "Booking Grid", "Event Calendar", "FullCalendar"],
    summary: "Interactive month, week, or day schedule view for plotting and editing timed events.",
    whenToUse: "Room reservations, clinic appointments, event calendars, and team schedules.",
    nativeSufficientWhen:
      "Listing a handful of upcoming events works fine with a plain HTML table or list.",
    pluginNeededWhen:
      "When you need month/week/day switching, slot clicking, drag/resize rescheduling, and multi-day event bars.",
    similarPartsDiff:
      "Datepickers collect a single form date/range; Calendars manage collections of scheduled events.",
  },
  datatable: {
    aliases: ["Table", "Data Grid", "Sortable Table", "Pagination", "DataTables"],
    summary:
      "Structured data table with sorting, incremental search, pagination, and page-size controls.",
    whenToUse: "Order lists, customer directories, search results, and audit log screens.",
    nativeSufficientWhen:
      "Static comparison tables under ~20 rows need only <table> and horizontal CSS scroll.",
    pluginNeededWhen:
      "When you need multi-column sorting, live filtering, pagination, CSV export, and row selection.",
    similarPartsDiff:
      "DataTables focus on browsing and filtering rows; Spreadsheets focus on cell-level editing and formulas.",
  },
  spreadsheet: {
    aliases: ["Spreadsheet", "Excel-like Grid", "Sheets UI", "Formula Grid", "Jspreadsheet"],
    summary:
      "Browser spreadsheet with row numbers, column letters, keyboard navigation, clipboard ranges, and formulas.",
    whenToUse: "Sales plans, quote line-items, budgets, and bulk master-data editing.",
    nativeSufficientWhen:
      "A few calculated rows can be handled with plain <input> fields and event listeners.",
    pluginNeededWhen:
      "When you need range selection, multi-cell copy/paste, SUM/IF formulas, Undo/Redo, and row/column operations.",
    similarPartsDiff:
      "DataTables target row browsing; Spreadsheets target continuous cell entry and formula recalculation.",
  },
  "breadcrumb-tabs-accordion": {
    aliases: ["Breadcrumb", "Tabs", "Accordion", "Disclosure", "Navigation"],
    summary:
      "Hierarchy trails (Breadcrumb), mutually exclusive panels (Tabs), and collapsible sections (Accordion).",
    whenToUse:
      "E-commerce categories, FAQs, product spec/review tabs, and documentation navigation.",
    nativeSufficientWhen:
      "Breadcrumbs need only <nav><ol> + CSS; Accordions work with native <details><summary> (and name for exclusivity); basic Tabs need only WAI-ARIA + minimal JS.",
    pluginNeededWhen:
      "When you need URL history sync, animated transitions, deeply nested drawers, or framework-matched styling.",
    similarPartsDiff:
      "Tabs switch peer views horizontally, Accordions expand/collapse vertically, and Breadcrumbs trace parent hierarchy.",
  },
  "cookie-consent": {
    aliases: ["Cookie Consent", "CMP", "Privacy Banner", "Cookie Settings", "CookieConsent"],
    summary:
      "Captures per-category user consent (Necessary / Analytics / Marketing) and gates optional scripts.",
    whenToUse: "Sites loading analytics, ads, or third-party embeds that require user consent.",
    nativeSufficientWhen:
      "Sites using strictly necessary functional cookies only often do not need a consent banner.",
    pluginNeededWhen:
      "When you need per-category persistence, reject/customize flows, footer reopen triggers, and consent-change callbacks.",
    similarPartsDiff:
      "js-cookie reads and writes cookies; CookieConsent provides the consent UI and category gating lifecycle.",
  },
  "form-validation": {
    aliases: ["Validation", "Input Check", "Error Messages", "jQuery Validation"],
    summary:
      "Validates required fields, formats, ranges, and cross-field rules with clear inline feedback.",
    whenToUse: "Contact, booking, order entry, and advanced search forms.",
    nativeSufficientWhen:
      "When required, type='email', and min/max with default browser tooltips are sufficient.",
    pluginNeededWhen:
      "When you need cross-field checks (start <= end), custom localized messages, controlled error placement, and live re-validation.",
    similarPartsDiff:
      "Inputmask guides typing format; Form Validation judges validity and communicates errors.",
  },
  "tree-dnd": {
    aliases: ["Tree View", "Hierarchy", "Drag and Drop", "Reorder", "jsTree", "SortableJS"],
    summary: "Collapsible parent-child trees and drag-and-drop list or board reordering.",
    whenToUse: "File browsers, category trees, kanban boards, and custom sort-order editors.",
    nativeSufficientWhen: "Static 2-level menus work well with nested <ul> and <details>.",
    pluginNeededWhen:
      "When you need cascading checkboxes, tree search, or smooth touch-enabled drag-and-drop sorting.",
    similarPartsDiff:
      "jsTree excels at hierarchical browsing/selection; SortableJS excels at reordering items and cards.",
  },
  "range-slider": {
    aliases: ["Range Slider", "Price Filter", "Dual Slider", "ion.rangeSlider"],
    summary:
      "Interactive slider for choosing a numeric min/max range with tick marks and formatted units.",
    whenToUse: "Price-range filters, hotel budgets, and numeric score bounds.",
    nativeSufficientWhen:
      "Single-value adjustments (volume, brightness) work natively with <input type='range'>.",
    pluginNeededWhen:
      "When you need dual min/max handles, formatted currency labels, and visual step grids.",
    similarPartsDiff: "Carousels switch visual slides; Range Sliders capture numeric input bounds.",
  },
  "animation-effects": {
    aliases: ["Animation", "Fade", "Slide Toggle", "Highlight", "mark.js", "jQuery Effects"],
    summary:
      "Visual state transitions including slide/fade toggles and DOM-safe search keyword highlighting.",
    whenToUse: "Highlighting search matches, smooth panel reveals, and micro-interactions.",
    nativeSufficientWhen:
      "Hover states, simple fades, and transforms perform best with native CSS transitions and @keyframes.",
    pluginNeededWhen:
      "When you need DOM-safe keyword highlighting (mark.js) or complex choreographed timelines (GSAP).",
    similarPartsDiff:
      "jQuery Effects (slideToggle, fadeIn) are convenient but should always respect prefers-reduced-motion.",
  },
};

export const COMPARISONS_EN: Record<
  string,
  Pick<ComparisonGuide, "title" | "summary" | "columns" | "rows" | "decisionRule">
> = {
  "modal-vs-toast": {
    title: "Modal vs. Toast",
    summary: "Interrupting the user for a decision versus passively reporting an outcome.",
    columns: ["Dimension", "Modal / Dialog", "Toast / Snackbar"],
    rows: [
      {
        label: "Flow interruption",
        values: ["Blocking (locks background)", "Non-blocking (brief corner alert)"],
      },
      {
        label: "Primary use cases",
        values: [
          "Delete confirms, focused forms, critical alerts",
          "Save complete, copied, added to cart",
        ],
      },
      {
        label: "Risk of missing",
        values: [
          "Low — stays open until dismissed",
          "High — auto-dismisses; unsuitable for critical errors",
        ],
      },
      {
        label: "Typical tools",
        values: [
          "Native <dialog> / SweetAlert2 / Bootstrap Modal",
          "Toastr / Notyf / aria-live regions",
        ],
      },
    ],
    decisionRule: [
      "Always confirm irreversible destructive actions with a Modal.",
      "Use Toast for success feedback and inline alerts directly under fields for form errors.",
    ],
  },
  "tooltip-vs-popover": {
    title: "Tooltip vs. Popover",
    summary: "Short read-only label hint versus interactive floating panel.",
    columns: ["Dimension", "Tooltip", "Popover"],
    rows: [
      {
        label: "Content",
        values: ["1–2 short lines of text", "Headings, descriptions, links, buttons"],
      },
      { label: "Trigger", values: ["Hover / keyboard focus", "Click / tap toggle"] },
      { label: "Interactivity", values: ["Read-only", "Interactive controls supported"] },
      {
        label: "Mobile fit",
        values: [
          "No hover on touch — never hide critical info",
          "Tap-to-open works well on mobile",
        ],
      },
    ],
    decisionRule: [
      "Keep always-needed instructions (e.g. password rules) visible in body text rather than hidden in a Tooltip.",
      "Delegate viewport collision flipping to Tippy.js or Floating UI.",
    ],
  },
  "datepicker-vs-calendar": {
    title: "Datepicker vs. Calendar",
    summary:
      "Entering a date/range in a form (Datepicker) versus managing scheduled events (Calendar).",
    columns: ["Dimension", "Datepicker / Date Range Picker", "Calendar / Scheduler"],
    rows: [
      {
        label: "Purpose",
        values: [
          "Select a date, time, or range as a form value",
          "Display and edit multiple events across month/week/day",
        ],
      },
      {
        label: "Data shape",
        values: [
          "Single date or start/end pair",
          "Array of event objects (start, end, title, resource)",
        ],
      },
      {
        label: "Typical libraries",
        values: [
          "Date Range Picker / flatpickr / <input type='date'>",
          "FullCalendar / TOAST UI Calendar",
        ],
      },
    ],
    decisionRule: [
      "Use Date Range Picker or flatpickr for search filters; use FullCalendar for booking schedules.",
      "Booking apps often pair both: FullCalendar for the schedule view and flatpickr inside the booking modal.",
    ],
  },
  "ui-css-frameworks": {
    title: "Bootstrap 4/5, Materialize, Bulma, jQuery UI & Fomantic UI",
    summary: "Compare jQuery dependency, generational shifts, and community forks accurately.",
    columns: ["Framework", "jQuery Dependency", "Characteristics & Lineage", "Best Fit"],
    rows: [
      {
        label: "Bootstrap 4.6",
        values: [
          "Required",
          "Legacy generation widely deployed; needs jQuery + Popper v1",
          "Maintaining existing Bootstrap 4 apps",
        ],
      },
      {
        label: "Bootstrap 5.3",
        values: [
          "None (Independent)",
          "Dropped jQuery in v5; pure JS API",
          "New admin panels and business web apps",
        ],
      },
      {
        label: "Materialize (Dogfalo 1.0)",
        values: [
          "Optional (dropped in 1.0)",
          "v0.100 required jQuery; Dogfalo repo stalled after 2018",
          "Maintaining or auditing legacy Dogfalo 1.0 sites",
        ],
      },
      {
        label: "Materialize fork (@materializecss/materialize 2.x)",
        values: [
          "None (Independent)",
          "Active community continuation (2.4.0) under a separate npm scope",
          "Ongoing Material Design maintenance",
        ],
      },
      {
        label: "Bulma 1.0",
        values: [
          "None (CSS-only)",
          "Pure CSS framework with no JS; NOT a jQuery plugin",
          "Lightweight CSS base paired with minimal custom JS/jQuery",
        ],
      },
      {
        label: "jQuery UI 1.14",
        values: [
          "Required",
          "Official jQuery widget suite; still maintained",
          "Maintaining legacy enterprise screens / Datepicker / Sortable",
        ],
      },
      {
        label: "Fomantic UI 2.9",
        values: [
          "Required",
          "Active community fork of Semantic UI with built-in Toast, etc.",
          "Continuing Semantic UI projects in a unified jQuery stack",
        ],
      },
    ],
    decisionRule: [
      "Never treat Bulma as a jQuery plugin — interactive toggles are wired separately.",
      "Always distinguish Dogfalo/materialize (1.0.0) from @materializecss/materialize (2.4.0).",
    ],
  },
  "select-libraries": {
    title: "Select2, Chosen, Tom Select & Native <select>",
    summary: "When to adopt a searchable select and which generation fits your stack.",
    columns: ["Candidate", "jQuery Dependency", "Strengths", "When to Choose"],
    rows: [
      {
        label: "Native <select>",
        values: [
          "None",
          "Zero JS weight, native mobile picker, built-in A11y",
          "Simple single-choice lists of 10 or fewer items",
        ],
      },
      {
        label: "Select2 4.2",
        values: [
          "Required",
          "AJAX search, tagging, custom templates, battle-tested",
          "Default choice for jQuery-based admin apps",
        ],
      },
      {
        label: "Chosen 1.8",
        values: [
          "Required",
          "Minimal setup and clean styling",
          "Legacy maintenance (Select2 / Tom Select win on features)",
        ],
      },
      {
        label: "Tom Select 2.7",
        values: [
          "None (Independent)",
          "Modern Selectize successor with TypeScript support",
          "New jQuery-free projects",
        ],
      },
    ],
    decisionRule: [
      "Avoid applying Select2 unconditionally to short selects — it hurts mobile input ergonomics.",
    ],
  },
  "spreadsheet-libraries": {
    title: "Jspreadsheet CE vs. Handsontable vs. ParamQuery (License Focus)",
    summary: "Always evaluate Community vs. Pro editions and formula-engine licenses separately.",
    columns: ["Candidate", "Verified License", "Formula Engine", "Key-Free Reproducibility"],
    rows: [
      {
        label: "Jspreadsheet CE 5.0",
        values: [
          "MIT (GitHub jspreadsheet/ce)",
          "Custom safe window.formula parser (no eval/new Function)",
          "High (used in Recipe B)",
        ],
      },
      {
        label: "Handsontable 19.0",
        values: [
          "Custom (Non-Commercial Eval / Paid Commercial)",
          "HyperFormula (GPL-3.0 or Commercial)",
          "Commercial or pure OSS use requires a contract",
        ],
      },
      {
        label: "ParamQuery 11.3",
        values: [
          "EULA (Free vs. Pro feature split)",
          "Edition-dependent",
          "Pro features require commercial licensing",
        ],
      },
    ],
    decisionRule: [
      "When readers need a transparent, license-key-free stack, Jspreadsheet CE + PapaParse + Chart.js is the clearest choice.",
    ],
  },
};

export const GLOSSARY_EN: Record<
  string,
  Pick<GlossaryTerm, "term" | "category" | "definition" | "distinction">
> = {
  Lightbox: {
    term: "Lightbox",
    category: "Images & Media",
    definition:
      "An overlay UI that dims the viewport and displays a full-resolution image when a thumbnail is clicked.",
    distinction:
      "Unlike general Modals, Lightboxes specialize in prev/next gallery navigation, captions, and image inspection.",
  },
  "Carousel / Slider": {
    term: "Carousel / Slider",
    category: "Display",
    definition:
      "A UI component that cycles through multiple images or cards horizontally or with fade transitions.",
    distinction:
      "Distinct from a numeric Range Slider — be careful because 'Slider' can mean either in English.",
  },
  "Modal / Dialog": {
    term: "Modal / Dialog",
    category: "Confirmation & Input",
    definition:
      "A foreground window that temporarily blocks background interaction to request confirmation or input.",
    distinction:
      "Unlike auto-dismissing Toasts, Modals wait for user dismissal. Native HTML <dialog> supports this directly.",
  },
  "Toast / Snackbar": {
    term: "Toast / Snackbar",
    category: "Notifications",
    definition:
      "A transient corner notification for async outcomes (save, copy, error) that disappears automatically.",
    distinction:
      "Non-blocking unlike Modals. Never rely solely on Toasts for critical errors or form validation.",
  },
  Tooltip: {
    term: "Tooltip",
    category: "Contextual Help",
    definition:
      "A small floating bubble displaying brief explanatory text on hover or keyboard focus.",
    distinction:
      "If the floating panel contains interactive links, buttons, or multiple sections, it is a Popover.",
  },
  Popover: {
    term: "Popover",
    category: "Contextual Actions",
    definition:
      "A click/tap-triggered floating panel containing headings, descriptions, links, buttons, or mini forms.",
    distinction: "Carries richer interactive content than a read-only Tooltip.",
  },
  "Searchable Select / Combobox": {
    term: "Searchable Select / Combobox",
    category: "Form Input",
    definition:
      "An enhanced select input supporting keyword filtering, multi-tag chips, and asynchronous option loading.",
    distinction:
      "Native <select> is faster for <=10 items; Autocomplete focuses more on free-text completion.",
  },
  "Datepicker / Date Range Picker": {
    term: "Datepicker / Date Range Picker",
    category: "Date Input",
    definition:
      "A form input widget opening a calendar popup to pick a single date or a start-to-end date range.",
    distinction:
      "Different from a Calendar/Scheduler (like FullCalendar) that plots multiple scheduled events.",
  },
  "Calendar / Scheduler": {
    term: "Calendar / Scheduler",
    category: "Scheduling",
    definition:
      "An application view displaying and editing events or bookings across month, week, and day timelines.",
    distinction: "Separate category from form-field Datepickers.",
  },
  "Data Table / Data Grid": {
    term: "Data Table / Data Grid",
    category: "Data Display",
    definition:
      "A feature-rich table with column sorting, incremental search, pagination, and page-size controls.",
    distinction:
      "Focused on browsing and filtering rows, whereas Spreadsheets focus on cell editing and formulas.",
  },
  Spreadsheet: {
    term: "Spreadsheet",
    category: "Calculation Grid",
    definition:
      "A browser calculation grid featuring row numbers, column headers, range selection, clipboard paste, and formulas.",
    distinction:
      "Centers on continuous cell entry, formulas, and Undo/Redo rather than read-heavy DataTable browsing.",
  },
  Breadcrumb: {
    term: "Breadcrumb",
    category: "Navigation",
    definition:
      "A trail (Home > Category > Detail) indicating the user's current position in the site hierarchy.",
    distinction:
      "Rarely needs a JS plugin — <nav aria-label='Breadcrumb'><ol> plus CSS is sufficient.",
  },
  Accordion: {
    term: "Accordion",
    category: "Navigation",
    definition: "Vertically stacked headings that expand and collapse detail panels on click.",
    distinction:
      "Buildable without JS using native <details><summary>. Differs from horizontal peer-switching Tabs.",
  },
  "Cookie Consent Banner / CMP": {
    term: "Cookie Consent Banner / CMP",
    category: "Privacy",
    definition:
      "UI that captures and stores user consent for optional cookies (analytics, marketing) and gates feature execution.",
    distinction:
      "Distinct from js-cookie (reading/writing cookies); CMP manages consent state and gating.",
  },
  "Event Delegation": {
    term: "Event Delegation",
    category: "jQuery Core",
    definition:
      "Attaching an event listener to a stable parent ($(parent).on('click', '.child', fn)) rather than dynamic child nodes.",
    distinction:
      "Keeps handlers working across DataTables page switches and Ajax redraws while reducing memory use.",
  },
  "Namespaced Events": {
    term: "Namespaced Events",
    category: "jQuery Core",
    definition:
      "Suffixing events like `click.myModal` so `.off('.myModal')` unbinds only your handlers cleanly.",
    distinction:
      "Prevents accidentally stripping unrelated `click` listeners attached by other plugins.",
  },
  "Double Initialization": {
    term: "Double Initialization",
    category: "jQuery Core",
    definition:
      "A classic bug where a plugin is initialized twice on the same element, duplicating DOM wrappers and listeners.",
    distinction:
      "Prevent by calling destroy() before re-initializing or checking initialized state.",
  },
};

export const LEARNING_PATHS_EN: Record<
  string,
  Pick<LearningPath, "title" | "audience" | "goal" | "steps">
> = {
  "ui-vocabulary": {
    title: "Path 1: Master UI Component Vocabulary & Boundaries",
    audience: "Web beginners, product managers, and junior frontend engineers",
    goal: "Map desired UX directly to standard UI names ('image zoom = Lightbox', 'save alert = Toast') and know when native HTML/CSS suffices.",
    steps: [
      {
        title: "1. Skim the Glossary to learn UI pattern terminology",
        href: "/glossary/",
        action: "Contrast Toast, Modal, Lightbox, and Carousel",
      },
      {
        title: "2. Study Native HTML vs. Plugin rules in UI Parts",
        href: "/ui-parts/",
        action: "Check where breadcrumbs, <details>, and <dialog> are enough",
      },
      {
        title: "3. Read side-by-side Comparisons for look-alike parts",
        href: "/comparisons/",
        action: "Compare Modal vs. Toast and Tooltip vs. Popover",
      },
      {
        title: "4. Try a live demo comparing native vs. plugin UX",
        href: "/libraries/select2/",
        action: "Compare native <select> against Select2",
      },
    ],
  },
  "corporate-ec-media": {
    title: "Path 2: Corporate, Media & E-Commerce UI Patterns",
    audience: "Agency developers and frontend markup engineers",
    goal: "Build carousels, lightboxes, consent banners, and navigation with accessibility and reduced-motion care.",
    steps: [
      {
        title: "1. Learn responsive & synced sliders with Slick Carousel",
        href: "/libraries/slick/",
        action: "Verify pause controls and prefers-reduced-motion handling",
      },
      {
        title: "2. Implement gallery zoom with Magnific Popup",
        href: "/libraries/magnific-popup/",
        action: "Test keyboard navigation (Left / Right / Esc)",
      },
      {
        title: "3. Combine plugins in the E-Commerce Product recipe",
        href: "/recipes/ec-product/",
        action: "Inspect .slick-cloned exclusion and SKU stock syncing",
      },
      {
        title: "4. Gate optional scripts in the Cookie Consent recipe",
        href: "/recipes/cookie-consent/",
        action: "Confirm rejected categories stay blocked in the live log",
      },
    ],
  },
  "admin-search-spreadsheet": {
    title: "Path 3: Admin Panels, Advanced Search & Spreadsheets",
    audience: "Business app and SaaS dashboard engineers",
    goal: "Architect data tables, form validation, booking calendars, AST-driven search, and formula spreadsheets cleanly.",
    steps: [
      {
        title: "1. Learn DataTables + jQuery Validation essentials",
        href: "/libraries/datatables/",
        action: "Practice delegated events across paginated rows",
      },
      {
        title: "2. Build CRUD & bulk actions in Order Admin",
        href: "/recipes/order-admin/",
        action: "Test multi-filter KPI synchronization",
      },
      {
        title: "3. Flagship Recipe A: X-Style Advanced Search AST",
        href: "/recipes/advanced-search/",
        action: "Verify basic modal, QueryBuilder, and URL restore parity",
      },
      {
        title: "4. Flagship Recipe B: Sales Plan Spreadsheet",
        href: "/recipes/spreadsheet-app/",
        action: "Test safe formula recalculation, Undo/Redo, and CSV round-trip",
      },
    ],
  },
  "legacy-maintenance": {
    title: "Path 4: Maintaining & Migrating Existing jQuery Apps",
    audience: "Engineers maintaining legacy apps or planning incremental jQuery migrations",
    goal: "Prevent double initialization and event leaks, and assess jQuery 3→4, Bootstrap 4→5, and Materialize fork risks accurately.",
    steps: [
      {
        title: "1. Solidify lifecycle patterns in Getting Started",
        href: "/getting-started/",
        action: "Review namespaced events, destroy(), noConflict, and Ajax abort",
      },
      {
        title: "2. Clarify UI/CSS Framework generations",
        href: "/frameworks/",
        action: "Distinguish Bootstrap 4 vs 5, Dogfalo Materialize vs fork, and Bulma",
      },
      {
        title: "3. Read Compatibility & Policy for jQuery 3 vs 4",
        href: "/policy/",
        action: "Separate declared dependencies from empirically verified behavior",
      },
      {
        title: "4. Filter jQuery-free successors in the Library Directory",
        href: "/libraries/",
        action: "Use the 'No jQuery' filter to identify migration targets",
      },
    ],
  },
};

export const DEMO_TITLES_EN: Record<string, string> = {
  "recipe-advanced-search": "Flagship Recipe A: X / Twitter-Style Advanced Search (55 Local Posts)",
  "recipe-spreadsheet": "Flagship Recipe B: Google Sheets-Style Sales Plan Spreadsheet",
  "recipe-order-admin": "Practical Recipe: Order & Customer Admin Panel",
  "recipe-booking-calendar": "Practical Recipe: Meeting Room & Studio Booking Calendar",
  "recipe-ec-product":
    "Practical Recipe: E-Commerce Product Detail (Slick + Magnific Popup + Select2 + Toastr)",
  "recipe-cookie-consent": "Practical Recipe: Cookie Consent Banner & Category Feature Gating",
  "select2-basic": "Select2: Searchable Select vs. Native <select>",
  "datatables-basic": "DataTables: Search, Sort, Pagination & Event Delegation",
  "daterangepicker-basic": "Date Range Picker: Range Selection & Presets",
  "flatpickr-basic": "flatpickr: Locale, Disabled Weekends & Range Mode",
  "slick-carousel": "Slick Carousel: Pause Control & Reduced-Motion Aware Slider",
  "magnific-popup-basic": "Magnific Popup: Gallery Lightbox & Keyboard Controls",
  "toastr-basic": "Toastr: Notification Types, Position & escapeHtml Safety",
  "jquery-validation-basic": "jQuery Validation: Inline Errors & Start <= End Correlation",
  "fullcalendar-basic": "FullCalendar: Month, Week & List Views with Event Click",
  "modal-comparison": "Modal Comparison: Native HTML <dialog> vs. SweetAlert2",
  "tippy-tooltip": "Tippy.js: Tooltip (Hover Hint) vs. Popover (Click Actions)",
  "jstree-sortable": "jsTree (Hierarchy) + SortableJS (Drag & Keyboard Reorder)",
  "ion-rangeslider-basic": "ion.rangeSlider: Dual-Handle Price Range Filter",
  "jquery-effects-mark": "jQuery Effects + mark.js: Safe Keyword Highlighting & Toggles",
  "nav-patterns": "Zero-Plugin Native Navigation (Breadcrumb, <details>, ARIA Tabs)",
  "framework-bootstrap": "Bootstrap 5.3 (No jQuery): Modal, Tabs & Accordion",
  "framework-materialize": "Materialize (Dogfalo 1.0.0): Modal, Tabs & M.toast",
  "framework-bulma": "Bulma 1.0.4 (Pure CSS) + Minimal jQuery Toggle",
  "jquery-ui-widgets": "jQuery UI 1.13: Dialog, Autocomplete & Sortable",
};

export function localizeCategory(c: Category, lang: Locale): Category {
  if (lang === "ja") return c;
  const en = CATEGORIES_EN[c.id];
  if (!en) return c;
  return { ...c, name: c.englishName, ...en };
}

export function localizeRecipe(
  r: RecipeSummary,
  lang: Locale,
): RecipeSummary & { badgeLabel: string } {
  if (lang === "ja") return { ...r, badgeLabel: r.badge };
  const en = RECIPES_EN[r.id];
  if (!en)
    return {
      ...r,
      badgeLabel: r.badge === "最重要レシピ" ? "Flagship Recipe" : "Practical Recipe",
    };
  return { ...r, ...en };
}

export function localizeUiPart(p: UiPart, lang: Locale): UiPart {
  if (lang === "ja") return p;
  const en = UI_PARTS_EN[p.id];
  if (!en) return p;
  return { ...p, name: p.englishName, ...en };
}

export function localizeComparison(c: ComparisonGuide, lang: Locale): ComparisonGuide {
  if (lang === "ja") return c;
  const en = COMPARISONS_EN[c.id];
  if (!en) return c;
  return { ...c, ...en };
}

export function localizeGlossary(g: GlossaryTerm, lang: Locale): GlossaryTerm {
  if (lang === "ja") return g;
  const en = GLOSSARY_EN[g.english];
  if (!en) return g;
  return { ...g, ...en };
}

export function localizeLearningPath(p: LearningPath, lang: Locale): LearningPath {
  if (lang === "ja") return p;
  const en = LEARNING_PATHS_EN[p.id];
  if (!en) return p;
  return { ...p, ...en };
}

export function localizeDemoTitle(id: string, fallback: string, lang: Locale): string {
  if (lang === "ja") return fallback;
  return DEMO_TITLES_EN[id] ?? fallback;
}
