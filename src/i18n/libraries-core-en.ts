import type { LibraryDetailGuide, LibraryEntry } from "../data/types";
import type { Locale } from "./ui";
import { LIBRARIES_CATALOG_EN, type LibraryBaseTranslation } from "./libraries-catalog-en";

export interface LibraryCoreTranslation extends LibraryBaseTranslation {
  guide: LibraryDetailGuide;
}

const ALL_FREE = "All features free for commercial use";
const NONE = "None";

export const LIBRARIES_CORE_EN: Record<string, LibraryCoreTranslation> = {
  jquery: {
    shortDesc:
      "Foundational library providing concise APIs for DOM manipulation, event delegation, Ajax, and plugin architecture.",
    useCases: ["Maintaining existing sites", "Plugin foundation", "Form & event orchestration"],
    edition: "Full / Slim",
    lineage: "Original (3.8.0 stable / 4.1.0 major)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "4.1.0 released on 2026-11-17; 3.x (3.8.0) and 4.x coexist.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A JavaScript library unifying CSS-selector DOM access, event delegation, attributes, Ajax, and plugin lifecycle APIs.",
      realWorldScenes: [
        "Maintaining existing business web apps and WordPress themes",
        "Integration hub for mature plugins like Select2 and DataTables",
        "Event delegation for dynamically appended form and table rows",
      ],
      installAndOrder: [
        "Always load jQuery core before every jQuery plugin.",
        "Never load jQuery twice on the same page — the second load wipes previously registered plugins.",
        "Check Full (includes Ajax/Effects) vs. Slim builds against your plugins' requirements.",
      ],
      keyOptions: [
        {
          name: "$(document).on('click.ns', selector, fn)",
          effect: "Delegated, namespaced event binding that works for dynamic DOM nodes",
        },
        {
          name: "$.noConflict()",
          effect: "Releases the global $ alias when another library needs it",
        },
      ],
      keyEvents: [
        {
          name: "DOMContentLoaded ($(fn))",
          when: "Safely initializes UI after the DOM tree is parsed",
        },
        { name: "custom.namespace", when: "Firing or cleanly unbinding custom namespaced events" },
      ],
      practicalNotes: [
        "Use .text() instead of .html() for user input to prevent DOM XSS.",
        "Abort stale jqXHR requests or check monotonic request IDs to avoid async search race conditions.",
      ],
      combinationExample:
        "Pairs Select2 + DataTables + Toastr, using delegated jQuery handlers to coordinate row actions and toast alerts.",
      lifecycleAndPitfalls: [
        "Call .off('.namespace') and plugin destroy() hooks before re-initializing to avoid duplicate listeners.",
        "Keep application state in plain JS arrays/objects rather than hiding it exclusively in DOM data attributes.",
      ],
      accessibilityAndMobile: [
        "Use native <button> elements instead of clickable <div>s for keyboard accessibility.",
        "Respect prefers-reduced-motion when animating UI transitions.",
      ],
      suitableFor: [
        "Maintaining and extending existing jQuery applications",
        "Admin interfaces leveraging mature plugins like DataTables and Select2",
      ],
      notSuitableFor: ["Greenfield large-scale SPAs with complex reactive client state"],
      noPluginAlternative:
        "For simple class toggles, fetch, and listeners, standard DOM APIs (querySelector / addEventListener / fetch) suffice.",
      tryItTasks: [
        "Enter a keyword in the demo to test mark.js highlighting alongside slideToggle.",
        "Toggle reduced motion to verify instant state switching.",
      ],
    },
  },
  select2: {
    shortDesc:
      "Classic plugin enhancing native <select> with keyword search, multi-tag chips, and AJAX remote options.",
    useCases: [
      "Search form language & author pickers",
      "Admin customer & category selects",
      "Tag inputs",
    ],
    edition: "Full / Standard",
    lineage: "Battle-tested successor inspired by Chosen",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "4.2.0 released on 2026-11-23; actively maintained.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A jQuery plugin upgrading standard <select> elements with search boxes, multi-tag chips, and async remote loading.",
      realWorldScenes: [
        "Language, author, and hashtag pickers in X-style Advanced Search",
        "Corporate customer selectors in Order Admin",
        "Color and size variant selectors in EC Product Detail",
      ],
      installAndOrder: [
        "1. Load select2.min.css",
        "2. Load jquery.min.js",
        "3. Load select2.full.min.js and call $('#my-select').select2(options)",
      ],
      keyOptions: [
        {
          name: "placeholder / allowClear",
          effect: "Shows placeholder copy and a clear (x) button",
        },
        {
          name: "minimumResultsForSearch",
          effect: "Set to Infinity to hide the search box, or a number threshold",
        },
        {
          name: "dropdownParent",
          effect: "Prevents dropdown clipping inside modals or overflow:hidden containers",
        },
        { name: "tags: true", effect: "Allows free-text entry to create new tag items on the fly" },
      ],
      keyEvents: [
        {
          name: "select2:select / select2:unselect",
          when: "Fires right after selecting/removing an item with its data object",
        },
        { name: "change", when: "Standard jQuery event for form-value synchronization" },
      ],
      practicalNotes: [
        "Set width: '100%' and wrapping styles for long labels.",
        "After programmatic updates, call .val(v).trigger('change') so the Select2 UI refreshes.",
      ],
      combinationExample:
        "In Advanced Search, Select2 syncs bidirectionally with the shared Search AST and removable condition chips via .val().trigger('change').",
      lifecycleAndPitfalls: [
        "Before re-initializing, check if ($el.hasClass('select2-hidden-accessible')) and call $el.select2('destroy').",
        "Dynamically appended <option> nodes render after triggering change.",
      ],
      accessibilityAndMobile: [
        "Supports arrow keys, Enter, and Esc; always set dropdownParent inside modals.",
      ],
      suitableFor: [
        "Dropdowns with 15+ options",
        "Admin forms needing search and multi-tag selection",
      ],
      notSuitableFor: [
        "Simple 5–10 item single-choice selects (native <select> is faster and lighter)",
      ],
      noPluginAlternative:
        "Use native <select> for short lists, or <input list='...'> with <datalist> for lightweight hints.",
      tryItTasks: [
        "Compare native <select> and Select2 side by side in the demo.",
        "Test keyword search, multi-tag selection, and the clear button.",
      ],
    },
  },
  datatables: {
    shortDesc:
      "Standard jQuery data grid adding live search, multi-column sorting, pagination, and page-size controls to HTML tables.",
    useCases: ["Order & customer admin lists", "Advanced search result tables", "Audit logs"],
    edition: "Core (MIT) / Editor (Commercial)",
    lineage: "DataTables 2/3 series (MIT core + optional commercial Editor)",
    freeScope: "Core DataTables, SearchBuilder, Buttons, and major extensions are free under MIT",
    paidExtensions: "DataTables Editor (inline CRUD add-on) is commercially licensed",
    maintenanceFact: "3.1.6 released on 2026-11-24; very actively maintained.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "Upgrades plain <table> markup into a searchable, sortable, paginated data grid with rich event hooks.",
      realWorldScenes: [
        "Primary order and customer listing in admin panels",
        "Sortable result table in Advanced Search",
        "Product SKU master tables",
      ],
      installAndOrder: [
        "1. Load dataTables.dataTables.min.css",
        "2. Load jquery.min.js",
        "3. Load dataTables.min.js + dataTables.dataTables.min.js",
        "4. Initialize via new DataTable('#table', options) or $('#table').DataTable(options)",
      ],
      keyOptions: [
        {
          name: "pageLength / order",
          effect: "Sets initial rows per page and default sort column",
        },
        { name: "language", effect: "Localizes search prompt, row counters, and zero-record copy" },
        {
          name: "columns[].render",
          effect: "Formats currencies or safe text (avoid unescaped HTML for XSS safety)",
        },
      ],
      keyEvents: [
        {
          name: "draw.dt",
          when: "Fires after every search, sort, or page change — ideal for updating KPI totals",
        },
        { name: "order.dt / search.dt", when: "Fires when sort order or search query changes" },
      ],
      practicalNotes: [
        "Customize language.zeroRecords for clear empty-state messaging.",
        "Wrap tables in a horizontal-scroll container for narrow viewports.",
      ],
      combinationExample:
        "In Order Admin, Select2 + flatpickr drive custom DataTables filters, and delegated row buttons edit records across all pages.",
      lifecycleAndPitfalls: [
        "Always delegate row clicks on $('#table tbody').on('click', '.btn', ...) so page 2+ rows keep working.",
        "Use table.$('.row-chk:checked', { search: 'applied' }) for multi-page bulk actions.",
      ],
      accessibilityAndMobile: [
        "Preserve semantic <thead>/<th scope='col'> markup and horizontal scroll on mobile.",
      ],
      suitableFor: ["Admin tables needing search, sorting, and pagination"],
      notSuitableFor: ["Static 10-row comparison tables or Excel-style formula editing"],
      noPluginAlternative:
        "Plain <table> + CSS overflow-x: auto suffices for small static datasets.",
      tryItTasks: [
        "Filter rows by keyword, switch pages, and click a delegated row action button on page 2.",
      ],
    },
  },
  daterangepicker: {
    shortDesc:
      "Classic jQuery date-range picker offering dual calendars and quick presets (Last 7 Days, This Month).",
    useCases: ["Advanced search date-range filters", "Sales report date bounds", "Booking ranges"],
    edition: "Standard",
    lineage: "Classic range picker by Dan Grossman",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "4.0.2 released on 2026-11-08; note Moment.js peer dependency.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A jQuery plugin for picking start-to-end date ranges with side-by-side calendars and one-click presets.",
      realWorldScenes: [
        "Post date-range filter in Advanced Search",
        "Analytics dashboard date presets",
        "Check-in to check-out range selection",
      ],
      installAndOrder: [
        "1. Load daterangepicker.css",
        "2. Load jquery.min.js",
        "3. Load moment.min.js",
        "4. Load daterangepicker.js (must follow moment.js)",
      ],
      keyOptions: [
        {
          name: "autoUpdateInput: false",
          effect: "Keeps the input empty initially to represent an unset date filter",
        },
        { name: "ranges", effect: "Defines one-click presets like Last 7 Days and This Month" },
        {
          name: "locale.format",
          effect: "Sets ISO format (YYYY-MM-DD) and localized button labels",
        },
      ],
      keyEvents: [
        {
          name: "apply.daterangepicker",
          when: "Provides picker.startDate and picker.endDate on Apply",
        },
        { name: "cancel.daterangepicker", when: "Clears the range condition on Cancel/Clear" },
      ],
      practicalNotes: [
        "Use autoUpdateInput: false in search forms so today's date is not silently applied by default.",
      ],
      combinationExample:
        "In Advanced Search, apply.daterangepicker writes start/end dates to the shared AST and cancel clears them.",
      lifecycleAndPitfalls: [
        "Set parentEl to the modal container when used inside a dialog.",
        "Call $el.data('daterangepicker')?.remove() on teardown.",
      ],
      accessibilityAndMobile: [
        "Provide clear text labels and allow direct YYYY-MM-DD entry alongside the calendar popup.",
      ],
      suitableFor: ["Search and report forms requiring preset date ranges"],
      notSuitableFor: [
        "Single-date inputs where Moment.js weight is undesirable (use flatpickr or native input)",
      ],
      noPluginAlternative:
        "Two native <input type='date'> fields handle simple start/end bounds with zero JS.",
      tryItTasks: [
        "Pick a preset range in the demo, then clear it and observe the apply/cancel event log.",
      ],
    },
  },
  flatpickr: {
    shortDesc:
      "Lightweight, dependency-free date, time, and range picker with rich localization and optional jQuery wrapper.",
    useCases: ["Booking date & time inputs", "Order date pickers", "Moment-free date selection"],
    edition: "Standard",
    lineage: "Dependency-free lightweight date picker (optional jQuery wrapper)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 4.6.13; no Moment.js required.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A lightweight, zero-dependency picker providing consistent single-date, time, and range selection across browsers.",
      realWorldScenes: [
        "Order date field in Order Admin",
        "Start and end time pickers in Booking Calendar",
        "Delivery date selection disabling weekends/holidays",
      ],
      installAndOrder: [
        "1. Load flatpickr.min.css",
        "2. Load flatpickr.min.js (+ optional locale file)",
        "3. Call flatpickr('#input', { dateFormat: 'Y-m-d' })",
      ],
      keyOptions: [
        {
          name: "mode: 'single' | 'range' | 'multiple'",
          effect: "Switches between single, range, and multi-date picking",
        },
        { name: "enableTime / time_24hr", effect: "Enables 24-hour time selection" },
        { name: "disable", effect: "Disables specific weekdays (weekends) or holiday dates" },
      ],
      keyEvents: [
        {
          name: "onChange(selectedDates, dateStr)",
          when: "Provides formatted date strings right after selection",
        },
      ],
      practicalNotes: [
        "Works both standalone and via $('#el').flatpickr(...); clean up with fp.destroy().",
      ],
      combinationExample:
        "Powers start/end time selection in Booking Calendar alongside jQuery Validation cross-field checks.",
      lifecycleAndPitfalls: [
        "Keep the instance when reopening modals and update via setDate() rather than re-initializing.",
      ],
      accessibilityAndMobile: [
        "With default disableMobile: false, mobile devices gracefully use native OS pickers.",
      ],
      suitableFor: ["Lightweight date/time inputs without Moment.js"],
      notSuitableFor: ["Simple single-date forms where native <input type='date'> is enough"],
      noPluginAlternative: "Native <input type='date'> and <input type='datetime-local'>.",
      tryItTasks: ["Toggle between single and range mode in the demo and test disabled weekends."],
    },
  },
  "jquery-querybuilder": {
    shortDesc:
      "Visual rule builder for constructing nested AND/OR filter groups as structured JSON.",
    useCases: [
      "Advanced Search nested mode",
      "Customer audience segmentation",
      "Log query builders",
    ],
    edition: "Standalone",
    lineage: "Classic rule builder by mistic100 (v3 improved Bootstrap 5 support)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "3.0.0 released on 2024-01-31; standalone build runs with jQuery alone.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A jQuery plugin letting users visually compose nested AND/OR filter groups and export them as structured JSON.",
      realWorldScenes: [
        "Nested Advanced Search rules like (A AND B) OR (C AND NOT D)",
        "Marketing audience segmentation builders",
        "Alert rule editors",
      ],
      installAndOrder: [
        "1. Load query-builder.default.css (or dark.css)",
        "2. Load jquery.min.js",
        "3. Load query-builder.standalone.js",
        "4. Call $('#builder').queryBuilder({ filters: [...] })",
      ],
      keyOptions: [
        {
          name: "filters",
          effect:
            "Defines field IDs, types, and allowed operators (contains, equal, greater, etc.)",
        },
        {
          name: "rules",
          effect: "Hydrates an initial AST tree ({ condition: 'AND'|'OR', rules: [...] })",
        },
      ],
      keyEvents: [
        {
          name: "afterUpdateRuleValue.queryBuilder",
          when: "Re-evaluates query preview right after editing a rule value",
        },
      ],
      practicalNotes: [
        "getRules() returns null when validation fails — always guard before evaluating.",
      ],
      combinationExample:
        "Shares one Search AST with the basic dark modal in Flagship Recipe A so nested OR rules are safely preserved.",
      lifecycleAndPitfalls: [
        "Use setRules(ast) to update state and queryBuilder('destroy') before removing the container.",
      ],
      accessibilityAndMobile: [
        "Stack nested groups vertically on narrow screens so deep rules remain usable on mobile.",
      ],
      suitableFor: ["Power-user nested AND/OR filter builders"],
      notSuitableFor: ["Simple 2–3 field search forms"],
      noPluginAlternative:
        "Plain form inputs + a simple AST builder suffice when nesting is not required.",
      tryItTasks: [
        "Add a nested OR group in Recipe A's QueryBuilder tab and inspect the generated preview.",
      ],
    },
  },
  "jspreadsheet-ce": {
    shortDesc:
      "MIT-licensed, key-free spreadsheet grid supporting cell types, range copy/paste, formulas, and Undo/Redo.",
    useCases: ["Sales plan sheets", "Order line-item grids", "Bulk master-data editing"],
    edition: "Community Edition (CE)",
    lineage: "Evolved from jExcel (Community Edition = MIT / Pro = Commercial)",
    freeScope:
      "CE (cell types, formulas, range selection, copy/paste, Undo/Redo, row/col ops) is free under MIT",
    paidExtensions:
      "Jspreadsheet Pro (direct .xlsx export, advanced multi-sheet styling, SLA) is commercial",
    maintenanceFact:
      "5.0.4 released on 2025-08-25; runs without any license key (wired to our safe formula parser).",
    jqVer: "3.8.0 (UI integration)",
    guide: {
      oneLiner:
        "An MIT-licensed browser spreadsheet delivering Excel/Sheets-style editing, range clipboard, formulas, and Undo/Redo.",
      realWorldScenes: [
        "Sales plan and budget simulations",
        "Bulk quote line-item editing",
        "Operational grids with CSV import/export",
      ],
      installAndOrder: [
        "1. Load jsuites.css + jspreadsheet.css",
        "2. Load jsuites.js + jspreadsheet/index.js",
        "3. Initialize jspreadsheet(container, { worksheets: [...] })",
      ],
      keyOptions: [
        {
          name: "columns[].type",
          effect: "Configures text, numeric, dropdown, or calendar cell editors",
        },
        {
          name: "worksheets[].data",
          effect: "Seeds the 2D array including formula strings like '=D1*E1'",
        },
        {
          name: "onchange / oninsertrow / ondeleterow",
          effect: "Hooks cell and row changes to KPIs and charts",
        },
      ],
      keyEvents: [
        { name: "onchange", when: "Fires right after a cell value or formula updates" },
        { name: "onundo / onredo", when: "Fires right after Undo or Redo restores state" },
      ],
      practicalNotes: [
        "Separate CSV (value-only via PapaParse with formula-injection neutralization) from JSON local persistence (preserves formulas).",
      ],
      combinationExample:
        "Flagship Recipe B combines Jspreadsheet CE + safe recursive-descent window.formula + Chart.js + PapaParse + jQuery.",
      lifecycleAndPitfalls: [
        "Never evaluate formulas with eval or new Function — use a safe recursive-descent parser.",
        "Call jspreadsheet.destroy(container) before remounting to prevent leaked listeners.",
      ],
      accessibilityAndMobile: [
        "Supports Arrow keys, Tab, Enter, Ctrl+C/V, and Ctrl+Z/Y; wrap in a horizontal scroll area on mobile.",
      ],
      suitableFor: ["Transparent, license-key-free browser spreadsheet apps"],
      notSuitableFor: ["Real-time multiplayer editing or full Excel VBA macro compatibility"],
      noPluginAlternative:
        "A few calculated lines can be built with <input> grids and standard event listeners.",
      tryItTasks: [
        "Edit a quantity cell in Recipe B and watch the subtotal formula, KPIs, and Chart.js bar chart update live.",
      ],
    },
  },
  slick: {
    shortDesc:
      "Classic jQuery carousel excelling at main/thumbnail two-way sync (asNavFor) and responsive breakpoints.",
    useCases: ["EC product photo + thumbnail sync", "Featured promo sliders", "Card carousels"],
    edition: "Standard",
    lineage: "Classic jQuery slider by Ken Wheeler",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "1.8.1 is the long-standing de-facto release; npm 2.0.0 published 2026-09-13.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A classic jQuery carousel making responsive slide counts and two-way thumbnail syncing (asNavFor) effortless.",
      realWorldScenes: [
        "Main photo + thumbnail gallery in EC Product Detail",
        "Case-study card sliders on corporate homepages",
      ],
      installAndOrder: [
        "1. Load slick.css + slick-theme.css",
        "2. Load jquery.min.js",
        "3. Load slick.min.js",
        "4. Call $('.slider').slick(options)",
      ],
      keyOptions: [
        {
          name: "asNavFor",
          effect: "Syncs slide selection bidirectionally with a second Slick instance",
        },
        { name: "slidesToShow / responsive", effect: "Adapts visible slide counts per breakpoint" },
        {
          name: "autoplay / autoplaySpeed",
          effect: "Auto-advances slides (always pair with pause + reduced-motion)",
        },
      ],
      keyEvents: [
        {
          name: "afterChange(e, slick, currentSlide)",
          when: "Reads the active slide index after transition",
        },
      ],
      practicalNotes: [
        "Automatically disable autoplay when prefers-reduced-motion: reduce is active.",
      ],
      combinationExample:
        "Paired with Magnific Popup in EC Product Detail, excluding .slick-cloned nodes so gallery counts stay exact.",
      lifecycleAndPitfalls: [
        "Call $('.slider.slick-initialized').slick('unslick') before re-initializing.",
        "Call slick('setPosition') when revealing a slider inside a previously hidden tab.",
      ],
      accessibilityAndMobile: [
        "Provide localized aria-labels on prev/next controls and a visible Pause/Play toggle for autoplay.",
      ],
      suitableFor: ["Maintaining jQuery sliders and synced thumbnail galleries"],
      notSuitableFor: [
        "New jQuery-free lightweight sites (prefer Splide, Swiper, or CSS Scroll Snap)",
      ],
      noPluginAlternative:
        "CSS Scroll Snap (scroll-snap-type: x mandatory) handles simple card strips without JS.",
      tryItTasks: [
        "Toggle Pause/Resume autoplay in the demo and check the current slide index log.",
      ],
    },
  },
  "magnific-popup": {
    shortDesc:
      "Lightweight MIT jQuery lightbox supporting image galleries, inline modals, and iframe popups.",
    useCases: ["EC product zoom", "Portfolio galleries", "Inline modals"],
    edition: "Standard",
    lineage: "By Dmitry Semenov (modern jQuery-free photo successor is PhotoSwipe)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "1.2.0 released on 2024-06-08 (includes XSS fixes); stable under MIT.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A lightweight MIT jQuery popup plugin for image gallery lightboxes and inline modal overlays.",
      realWorldScenes: [
        "Product image zoom in EC Product Detail",
        "Prev/next photo galleries",
        "Inline detail overlays",
      ],
      installAndOrder: [
        "1. Load magnific-popup.css",
        "2. Load jquery.min.js",
        "3. Load jquery.magnific-popup.min.js",
      ],
      keyOptions: [
        {
          name: "delegate",
          effect: "Delegates link clicks from a parent (ideal for excluding .slick-cloned)",
        },
        { name: "gallery.enabled: true", effect: "Enables prev/next arrows and item counters" },
        {
          name: "type: 'image' | 'inline'",
          effect: "Switches between image zoom and inline HTML modal",
        },
      ],
      keyEvents: [
        {
          name: "mfpOpen / mfpClose",
          when: "Hooks popup open/close for logging or focus restoration",
        },
      ],
      practicalNotes: ["Escape any user-supplied text placed inside captions."],
      combinationExample:
        "Combined with Slick Carousel in EC Product Detail to zoom the currently selected slide.",
      lifecycleAndPitfalls: ["Close programmatically anytime with $.magnificPopup.close()."],
      accessibilityAndMobile: [
        "Supports Esc to close, Left/Right arrows for gallery navigation, and focus restoration on close.",
      ],
      suitableFor: ["Lightweight MIT jQuery image lightboxes"],
      notSuitableFor: ["Touch-heavy pinch-zoom photo apps (prefer PhotoSwipe)"],
      noPluginAlternative: "A single image zoom modal can be built with native <dialog>.",
      tryItTasks: ["Click an image in the demo and navigate with Left, Right, and Esc keys."],
    },
  },
  toastr: {
    shortDesc:
      "Classic one-liner jQuery toast notifications for success, info, warning, and error alerts.",
    useCases: ["Save confirmations", "Add-to-cart feedback", "Bulk action results"],
    edition: "Standard",
    lineage: "Classic jQuery toast by CodeSeven (jQuery-free alternative: Notyf)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Feature-complete and stable at 2.1.4 (2017); low update frequency.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "Non-blocking corner notifications for success, info, warning, and error outcomes in jQuery apps.",
      realWorldScenes: [
        "Order creation and bulk-ship confirmations",
        "Add-to-cart notifications in EC pages",
      ],
      installAndOrder: [
        "1. Load toastr.min.css",
        "2. Load jquery.min.js",
        "3. Load toastr.min.js",
        "4. Set toastr.options.escapeHtml = true; call toastr.success('Saved')",
      ],
      keyOptions: [
        {
          name: "escapeHtml: true",
          effect: "Strongly recommended to prevent XSS when displaying dynamic text",
        },
        {
          name: "positionClass",
          effect: "Controls corner placement (toast-top-right, toast-bottom-right, etc.)",
        },
        {
          name: "progressBar / timeOut",
          effect: "Shows countdown bar and auto-dismiss duration in ms",
        },
      ],
      keyEvents: [
        { name: "onclick / onHidden", when: "Hooks notification clicks and dismissal completion" },
      ],
      practicalNotes: [
        "Never use auto-dismissing toasts alone for critical warnings or form validation details.",
      ],
      combinationExample: "Reports create, edit, and bulk-update outcomes in Order Admin.",
      lifecycleAndPitfalls: [
        "Enable preventDuplicates: true to avoid notification floods on rapid clicks.",
      ],
      accessibilityAndMobile: [
        "Uses role='alert' / aria-live; full-width top/bottom placement prevents clipping on small screens.",
      ],
      suitableFor: ["Lightweight feedback toasts in jQuery admin apps"],
      notSuitableFor: ["jQuery-free projects (prefer Notyf)"],
      noPluginAlternative: "A fixed container + aria-live='polite' + setTimeout takes ~30 lines.",
      tryItTasks: [
        "Switch positions and progress-bar options in the demo and trigger each alert type.",
      ],
    },
  },
  "jquery-validation": {
    shortDesc:
      "Veteran jQuery form validation plugin managing required, format, range, and custom cross-field rules.",
    useCases: ["Order entry forms", "Booking time-range validation", "Signup forms"],
    edition: "Standard",
    lineage: "Long-standing official-lineage jQuery validation plugin",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact:
      "1.22.1 released on 2026-02-18; declares peerDependencies support for jQuery 4.0.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "Declarative rule and custom-validator plugin unifying inline error placement and localized messages.",
      realWorldScenes: [
        "Order amount and required field checks",
        "Start time < end time correlation checks in Booking Calendar",
        "Email and phone validation in signup forms",
      ],
      installAndOrder: [
        "1. Load jquery.min.js",
        "2. Load jquery.validate.min.js",
        "3. Call $('#form').validate({ rules, messages, submitHandler })",
      ],
      keyOptions: [
        { name: "rules / messages", effect: "Declares per-field rules and custom error messages" },
        { name: "submitHandler", effect: "Runs submission logic only after all rules pass" },
        {
          name: "$.validator.addMethod",
          effect: "Registers custom cross-field validators (e.g. start <= end)",
        },
      ],
      keyEvents: [
        {
          name: "invalid-form.validate",
          when: "Provides error count and first invalid field on failed submit",
        },
      ],
      practicalNotes: [
        "When paired with Select2, call $(this).valid() on change so resolved errors clear immediately.",
      ],
      combinationExample:
        "Coordinates with Select2 and flatpickr in both Order Admin and Booking Calendar.",
      lifecycleAndPitfalls: [
        "Call validator.resetForm() when resetting forms to clear error classes and messages cleanly.",
      ],
      accessibilityAndMobile: [
        "Associates aria-invalid='true' and descriptive error labels with each invalid control.",
      ],
      suitableFor: ["jQuery forms needing cross-field rules and unified inline error styling"],
      notSuitableFor: ["Tiny forms where HTML5 required and type attributes suffice"],
      noPluginAlternative:
        "Native HTML5 Constraint Validation API (checkValidity / reportValidity).",
      tryItTasks: [
        "Submit empty fields in the demo, inspect inline errors, and fix values to watch errors clear live.",
      ],
    },
  },
  fullcalendar: {
    shortDesc:
      "Full-featured event calendar with month/week/day/list views, drag-and-drop rescheduling, and click slots.",
    useCases: ["Meeting room & studio booking", "Clinic & lesson schedules", "Project calendars"],
    edition: "Standard (MIT) / Premium Scheduler (Commercial)",
    lineage: "v3 required jQuery; v4+ is jQuery-independent (integrates smoothly with jQuery code)",
    freeScope: "Month, week, day, list views, drag-and-drop, and slot clicks are free under MIT",
    paidExtensions: "Resource timeline views require a Premium commercial license",
    maintenanceFact: "7.1.5 released on 2026-11-12; demos verified with global bundle 6.1.17.",
    jqVer: "3.8.0 (UI integration)",
    guide: {
      oneLiner:
        "Renders month, week, day, and list schedules with interactive slot clicking, drag moves, and resizing.",
      realWorldScenes: [
        "Meeting room and studio booking apps",
        "Public event calendars",
        "Shift and workload schedules",
      ],
      installAndOrder: [
        "1. Load fullcalendar/index.global.min.js",
        "2. Render via new FullCalendar.Calendar(el, { initialView: 'dayGridMonth', events }).render()",
      ],
      keyOptions: [
        {
          name: "initialView / headerToolbar",
          effect: "Configures month/week/list views and toolbar buttons",
        },
        { name: "editable: true", effect: "Enables dragging and resizing events" },
        {
          name: "dateClick / eventClick / eventDrop",
          effect: "Hooks empty slot clicks, event details, and move conflict checks",
        },
      ],
      keyEvents: [
        {
          name: "eventDrop(info)",
          when: "Fires after drag move; call info.revert() if a conflict is detected",
        },
      ],
      practicalNotes: [
        "jQuery modal handlers can call calendar.addEvent() and event.remove() directly to stay in sync.",
      ],
      combinationExample:
        "Paired with flatpickr, Select2, and jQuery Validation in Booking Calendar for same-room conflict detection.",
      lifecycleAndPitfalls: [
        "Call calendar.updateSize() after revealing a calendar inside a previously hidden tab.",
      ],
      accessibilityAndMobile: [
        "Switch to listWeek on narrow mobile screens for readable event lists.",
      ],
      suitableFor: ["Applications managing scheduled events on a time axis"],
      notSuitableFor: ["Picking a single date in a form (use flatpickr or native date input)"],
      noPluginAlternative:
        "A plain HTML list or table suffices for a handful of static upcoming events.",
      tryItTasks: ["Switch between Month, Week, and List views in the demo and click an event."],
    },
  },
  bootstrap: {
    shortDesc:
      "World-standard UI framework bundling grid, forms, modals, tabs, and accordions (jQuery-free since v5).",
    useCases: ["Admin panels", "Rapid prototypes", "Maintaining Bootstrap 4 & 5 apps"],
    edition: "v5.3 (v4.6 legacy)",
    lineage:
      "v4.6 required jQuery; v5.x dropped jQuery (optional plugin bridge if jQuery is present)",
    freeScope: ALL_FREE,
    paidExtensions: "Optional paid official themes; core framework is completely free",
    maintenanceFact: "5.3.9 released on 2026-11-11; v5 is current while v4.6 is EOL.",
    jqVer: "Optional (verified with 3.8.0)",
    guide: {
      oneLiner:
        "Comprehensive UI framework offering responsive grids, forms, modals, tabs, and accordions with consistent design.",
      realWorldScenes: [
        "Internal admin dashboards and CRUD screens",
        "Upgrading legacy Bootstrap 4 apps to v5",
      ],
      installAndOrder: [
        "1. Load bootstrap.min.css",
        "2. Load bootstrap.bundle.min.js (includes Popper; no jQuery required in v5)",
      ],
      keyOptions: [
        {
          name: "data-bs-toggle / data-bs-target",
          effect: "v5 prefixes data attributes with bs- (v4 used data-toggle)",
        },
        {
          name: "new bootstrap.Modal(el)",
          effect:
            "v5 native JS API (jQuery bridge $('#m').modal('show') still works when jQuery is loaded)",
        },
      ],
      keyEvents: [
        {
          name: "shown.bs.modal / hidden.bs.modal",
          when: "Fires after modal open/close transitions complete",
        },
      ],
      practicalNotes: [
        "When migrating from v4 to v5, update data-toggle to data-bs-toggle and remove unused jQuery bindings.",
      ],
      combinationExample:
        "Combines Bootstrap 5 layout and modals with Select2 and DataTables Bootstrap themes.",
      lifecycleAndPitfalls: [
        "Avoid mixing multiple CSS frameworks in the same document (this site isolates framework demos in iframes).",
      ],
      accessibilityAndMobile: [
        "Modals include focus trapping, Esc closing, and WAI-ARIA attributes out of the box.",
      ],
      suitableFor: ["Fast, uniform UI without building a design system from scratch"],
      notSuitableFor: ["Bespoke brand sites where fighting framework overrides slows you down"],
      noPluginAlternative: "CSS Grid/Flexbox for layouts and native <dialog> for simple modals.",
      tryItTasks: [
        "Operate the Modal, Tabs, and Accordion in the demo and verify v5 runs without jQuery.",
      ],
    },
  },
  "materialize-css": {
    shortDesc:
      "Original Dogfalo 1.0 Material Design UI framework (distinct from v0.100 and the active community fork).",
    useCases: ["Maintaining legacy Dogfalo Materialize 1.0 sites", "Material Design prototypes"],
    edition: "Dogfalo 1.0.0 (Original)",
    lineage:
      "Dogfalo/materialize (0.100 required jQuery; 1.0.0 dropped jQuery and stalled; active fork is @materializecss/materialize)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact:
      "Dogfalo repo stalled after 1.0.0 (2018-09-09); ongoing work moved to @materializecss/materialize 2.4.0.",
    jqVer: "Optional (1.0 is independent)",
    guide: {
      oneLiner: "Original Dogfalo 1.0 Material Design UI framework (jQuery-independent since 1.0).",
      realWorldScenes: [
        "Maintaining existing Materialize 1.0 websites",
        "Inspecting Material floating labels, waves, and M.toast",
      ],
      installAndOrder: [
        "1. Load materialize.min.css",
        "2. Load materialize.min.js",
        "3. Initialize via M.Modal.init(elems) / M.Tabs.init(elems) (or $('.modal').modal() with jQuery)",
      ],
      keyOptions: [
        {
          name: "M.Modal.init(el, { dismissible })",
          effect: "Controls backdrop dismissal and modal lifecycle hooks",
        },
        {
          name: "M.toast({ html })",
          effect: "Shows a Material toast (always escape user-provided strings)",
        },
      ],
      keyEvents: [
        { name: "onOpenEnd / onCloseEnd", when: "Callbacks fired when modal animations complete" },
      ],
      practicalNotes: [
        "M.toast({ html }) interprets HTML — never pass raw user input.",
        "For new projects, evaluate the community fork (@materializecss/materialize) instead of stalled Dogfalo 1.0.",
      ],
      combinationExample:
        "Runs Materialize 1.0 Modal, Tabs, and M.toast inside an isolated iframe without colliding with site CSS.",
      lifecycleAndPitfalls: [
        "Distinguish 0.100 (jQuery required), Dogfalo 1.0 (stalled), and @materializecss/materialize 2.x (active fork).",
      ],
      accessibilityAndMobile: [
        "Verify keyboard focus and contrast on floating labels when maintaining legacy Materialize screens.",
      ],
      suitableFor: ["Maintaining legacy Dogfalo Materialize 1.0 codebases"],
      notSuitableFor: ["New production apps (prefer @materializecss/materialize or Bootstrap 5)"],
      noPluginAlternative: "Standard CSS custom properties + native <dialog>.",
      tryItTasks: [
        "Open the Materialize Modal, switch Tabs, and trigger M.toast in the isolated demo.",
      ],
    },
  },
  bulma: {
    shortDesc:
      "Pure CSS framework containing zero JavaScript — NOT a jQuery plugin; pair with minimal JS/jQuery only where needed.",
    useCases: [
      "Lightweight CSS base + minimal jQuery toggles",
      "Clean-class admin panels & landing pages",
    ],
    edition: "v1.0",
    lineage: "Pure CSS framework by Jeremy Thomas (v1.0 added CSS variables & dark mode)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "1.0.4 released on 2025-04-19; actively maintained as CSS-only.",
    jqVer: "Optional (verified with 3.8.0 for toggles)",
    guide: {
      oneLiner:
        "A zero-JS CSS framework built around readable modifier classes (.button, .is-primary, .is-active).",
      realWorldScenes: [
        "Sites wanting clean CSS styling with custom vanilla JS or minimal jQuery",
        "Lightweight projects avoiding bundled framework JavaScript",
      ],
      installAndOrder: [
        "1. Load bulma.min.css only",
        "2. Wire interactive modals, tabs, and navbar burgers by toggling .is-active in JS or jQuery",
      ],
      keyOptions: [
        {
          name: ".modal.is-active",
          effect: "Displays a Bulma modal purely via CSS class toggling",
        },
        { name: ".tabs li.is-active", effect: "Highlights the active tab item" },
      ],
      keyEvents: [
        {
          name: "Custom click / keydown (Esc)",
          when: "Your code owns open/close, Esc dismissal, and focus restoration",
        },
      ],
      practicalNotes: [
        "Never categorize Bulma as a jQuery plugin — jQuery is purely an optional helper for .toggleClass('is-active').",
      ],
      combinationExample:
        "The demo pairs Bulma 1.0 CSS with ~15 lines of jQuery to power Modal, Tabs, and Notification dismissal.",
      lifecycleAndPitfalls: [
        "Remember to implement Esc key closing and focus return on custom Bulma modals.",
      ],
      accessibilityAndMobile: ["Wire aria-expanded on .navbar-burger toggles for mobile menus."],
      suitableFor: ["Clean CSS architecture paired with lightweight custom JS/jQuery"],
      notSuitableFor: ["Teams expecting turnkey JavaScript widgets out of the box"],
      noPluginAlternative: "Bulma itself has zero JS; pair with native <dialog> or <details>.",
      tryItTasks: [
        "Toggle the Bulma Modal, Tabs, and Notification in the demo and inspect the 15-line JS tab.",
      ],
    },
  },
  "jquery-ui": {
    shortDesc:
      "Official jQuery widget suite bundling Dialog, Datepicker, Tabs, Accordion, Sortable, and Autocomplete.",
    useCases: ["Maintaining legacy enterprise apps", "All-in-one Dialog / Datepicker / Sortable"],
    edition: "Full / Custom Download",
    lineage: "Official jQuery Foundation widget suite",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact:
      "1.14.2 released on 2026-01-28; security and compatibility maintenance continues.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "Official jQuery widget collection (Dialog, Tabs, Accordion, Datepicker, Autocomplete) and interactions (Sortable).",
      realWorldScenes: [
        "Maintaining long-running internal business web apps",
        "Understanding the jQuery UI Widget Factory ($('el').widget('option', ...))",
      ],
      installAndOrder: [
        "1. Load jquery-ui.min.css",
        "2. Load jquery.min.js",
        "3. Load jquery-ui.min.js",
      ],
      keyOptions: [
        {
          name: "$('#dlg').dialog({ modal: true, autoOpen: false })",
          effect: "Initializes a modal dialog opened on demand via dialog('open')",
        },
        {
          name: "$('#list').sortable({ update })",
          effect: "Enables drag reordering on list items",
        },
      ],
      keyEvents: [
        { name: "sortupdate / dialogclose", when: "Fires when sorting commits or a dialog closes" },
      ],
      practicalNotes: [
        "Loading jQuery UI alongside Bootstrap can cause $.fn.tooltip and $.fn.button name collisions.",
      ],
      combinationExample:
        "The isolated demo runs Dialog, Accordion, Autocomplete, and Sortable together in one frame.",
      lifecycleAndPitfalls: [
        "Explicitly tear down widgets with .dialog('destroy') or .sortable('destroy').",
      ],
      accessibilityAndMobile: [
        "For touch-device drag sorting, prefer SortableJS over legacy jQuery UI Sortable.",
      ],
      suitableFor: ["Maintaining and incrementally upgrading existing jQuery UI systems"],
      notSuitableFor: ["Mobile-first greenfield web applications"],
      noPluginAlternative: "Native <dialog>, <details>, <datalist>, and SortableJS.",
      tryItTasks: ["Try Dialog, Accordion, Autocomplete, and Sortable inside the isolated demo."],
    },
  },
  sweetalert2: {
    shortDesc:
      "Promise-based, accessible confirmation and input dialog replacing native browser alert/confirm.",
    useCases: ["Delete confirmations", "Completion modals", "Simple input prompts"],
    edition: "Standard",
    lineage: "Actively maintained successor to SweetAlert",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "11.26.26 released on 2026-11-24; very active.",
    jqVer: "None (verified with 3.8.0)",
    guide: {
      oneLiner:
        "An accessible, Promise-driven (async/await) confirmation and prompt modal library.",
      realWorldScenes: [
        "Destructive delete confirmations ('Delete this order?')",
        "Explicit completion and warning dialogs",
      ],
      installAndOrder: [
        "1. Load sweetalert2.all.min.js (CSS bundled)",
        "2. Call const res = await Swal.fire({ title, icon: 'warning', showCancelButton: true })",
      ],
      keyOptions: [
        {
          name: "showCancelButton / confirmButtonText",
          effect: "Configures confirm/cancel labels and actions",
        },
        {
          name: "preConfirm",
          effect: "Handles async loading spinners and validation errors inside the dialog",
        },
      ],
      keyEvents: [
        {
          name: "Promise resolve ({ isConfirmed, isDismissed, value })",
          when: "Resolves as soon as the user confirms or cancels",
        },
      ],
      practicalNotes: [
        "Prefer the auto-escaped text option; never pass untrusted strings to the html option.",
      ],
      combinationExample:
        "Compared side by side against native HTML <dialog> in the modal-comparison demo.",
      lifecycleAndPitfalls: ["Works directly with async/await inside jQuery click handlers."],
      accessibilityAndMobile: [
        "Built-in role='dialog', focus trapping, Esc dismissal, and focus restoration.",
      ],
      suitableFor: ["Delete confirms, status transitions, and quick single-field prompts"],
      notSuitableFor: ["Complex multi-field forms (use a dedicated modal or page)"],
      noPluginAlternative: "Native HTML <dialog> + showModal() provides zero-dependency modals.",
      tryItTasks: [
        "Open both native <dialog> and SweetAlert2 in the demo to compare Esc and focus restoration.",
      ],
    },
  },
  tippy: {
    shortDesc: "Accessible Tooltip and Popover library with automatic viewport collision flipping.",
    useCases: ["Icon button hints", "Interactive status popovers"],
    edition: "Bundle",
    lineage: "Built on Popper v2 (next-gen positioning engine is Floating UI)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "Stable at 6.3.7; @floating-ui/dom is the lower-level positioning successor.",
    jqVer: "None (verified with 3.8.0)",
    guide: {
      oneLiner:
        "Positions Tooltips and interactive Popovers automatically on hover, focus, or click without viewport clipping.",
      realWorldScenes: [
        "Short labels on admin toolbar icons (Tooltip)",
        "Floating action menus and detail cards (Popover)",
      ],
      installAndOrder: [
        "1. Load popper.min.js",
        "2. Load tippy-bundle.umd.min.js",
        "3. Call tippy('[data-tippy-content]')",
      ],
      keyOptions: [
        {
          name: "interactive: true + trigger: 'click'",
          effect: "Switches to an interactive Popover with clickable links/buttons",
        },
        {
          name: "placement",
          effect: "Sets preferred side (top/bottom/left/right) with automatic edge flip",
        },
      ],
      keyEvents: [
        { name: "onShow / onHide", when: "Hooks open/close for logging or lazy content creation" },
      ],
      practicalNotes: [
        "Never hide mandatory instructions inside hover Tooltips — touch devices have no hover.",
      ],
      combinationExample:
        "The demo contrasts hover/focus Tooltip and click-interactive Popover side by side.",
      lifecycleAndPitfalls: [
        "Call instance.destroy() before removing dynamic trigger elements to avoid orphaned DOM.",
      ],
      accessibilityAndMobile: ["Appears on keyboard focus and dismisses cleanly with Esc."],
      suitableFor: ["Tooltips and Popovers needing automatic viewport flipping"],
      notSuitableFor: ["Simple hints where the HTML title attribute is sufficient"],
      noPluginAlternative:
        "HTML title attribute / CSS for basic hints; native HTML Popover API for click panels.",
      tryItTasks: ["Test both Tooltip and Popover using Tab, Enter, and Esc in the demo."],
    },
  },
  jstree: {
    shortDesc:
      "Classic jQuery tree widget with cascading checkboxes, collapsible nodes, and live tree search.",
    useCases: ["File & folder browsers", "Role/category permission trees", "Org-chart pickers"],
    edition: "Standard",
    lineage: "Classic jQuery tree plugin by Ivan Bozhanov",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "3.3.17 released on 2024-09-10; maintained.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "Renders hierarchical trees with cascading parent/child checkboxes and instant node search.",
      realWorldScenes: ["Permission and category trees", "Document and folder hierarchy browsers"],
      installAndOrder: [
        "1. Load jstree/themes/default/style.min.css",
        "2. Load jquery.min.js",
        "3. Load jstree.min.js",
      ],
      keyOptions: [
        {
          name: "plugins: ['checkbox', 'search', 'wholerow']",
          effect: "Enables checkboxes, live search, and full-row clicking",
        },
        { name: "core.data", effect: "Populates nodes from a JSON array or async loader" },
      ],
      keyEvents: [
        {
          name: "changed.jstree",
          when: "Provides data.selected IDs right after selection changes",
        },
      ],
      practicalNotes: ["Debounce search input (~150ms) before calling .jstree(true).search(q)."],
      combinationExample:
        "Shown side by side with SortableJS in the demo to contrast hierarchical trees vs. list reordering.",
      lifecycleAndPitfalls: ["Call .jstree('destroy') before rebuilding the tree."],
      accessibilityAndMobile: ["Supports WAI-ARIA tree roles and arrow-key navigation."],
      suitableFor: ["Multi-level trees needing cascading checkboxes and search"],
      notSuitableFor: ["Simple 2-level static menus (<details> suffices)"],
      noPluginAlternative:
        "Nested <details><summary> handles static collapsible hierarchies without JS.",
      tryItTasks: [
        "Type a filter keyword in the tree search box and inspect cascading checkbox selection IDs.",
      ],
    },
  },
  sortablejs: {
    shortDesc:
      "Touch-friendly, zero-dependency library for smooth drag-and-drop list and kanban reordering.",
    useCases: ["Kanban boards", "Drag-to-reorder sort lists", "Form field ordering"],
    edition: "Standard",
    lineage: "Modern jQuery-free DnD standard (optional jQuery adapter available)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "1.15.7 released on 2026-02-11; strong touch support and tiny footprint.",
    jqVer: "None (verified with 3.8.0)",
    guide: {
      oneLiner:
        "Zero-dependency, touch-enabled drag-and-drop sorting for lists and multi-column kanban boards.",
      realWorldScenes: [
        "Display-order editors in admin panels",
        "Dragging cards across kanban status columns",
      ],
      installAndOrder: [
        "1. Load Sortable.min.js",
        "2. Call Sortable.create(el, { animation: 150, handle: '.drag-handle', onEnd })",
      ],
      keyOptions: [
        {
          name: "handle",
          effect:
            "Restricts drag initiation to a handle icon so text selection and buttons work cleanly",
        },
        { name: "group", effect: "Allows dragging items between multiple lists" },
      ],
      keyEvents: [
        { name: "onEnd(evt)", when: "Persists the new order using evt.oldIndex and evt.newIndex" },
      ],
      practicalNotes: ["Always pair drag handles with Up/Down buttons for keyboard accessibility."],
      combinationExample:
        "The demo provides both drag handles and keyboard Up/Down buttons updating the order array live.",
      lifecycleAndPitfalls: ["Call sortable.destroy() before re-initializing."],
      accessibilityAndMobile: [
        "Native touch support built in; add explicit keyboard move buttons for full accessibility.",
      ],
      suitableFor: ["Mobile-friendly list reordering and kanban boards"],
      notSuitableFor: ["Hierarchical parent-child tree selection (use jsTree)"],
      noPluginAlternative: "Simple Move Up / Move Down buttons suffice for short lists.",
      tryItTasks: [
        "Drag a card or click the Up/Down buttons in the demo and watch the order log update.",
      ],
    },
  },
  "vanilla-cookieconsent": {
    shortDesc:
      "MIT consent management UI providing category consent, preferences modal, reopen triggers, and gating hooks.",
    useCases: ["Consent-gating analytics & ads", "Privacy preferences modal"],
    edition: "v3",
    lineage: "v3 by orestbida (distinct from Osano CookieConsent and commercial Cookiebot)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact:
      "3.3.0 released on 2026-11-03; very active (identify by npm package name to avoid homonyms).",
    jqVer: "None (verified with js-cookie + 3.8.0)",
    guide: {
      oneLiner:
        "MIT consent manager capturing Necessary/Analytics/Marketing choices and gating optional scripts via callbacks.",
      realWorldScenes: [
        "Cookie consent banners for corporate, media, and EC sites",
        "Footer 'Cookie Settings' modal for revoking or updating consent",
      ],
      installAndOrder: [
        "1. Load cookieconsent.css",
        "2. Load cookieconsent.umd.js",
        "3. Call CookieConsent.run({ categories, language, onConsent, onChange })",
      ],
      keyOptions: [
        {
          name: "categories.necessary.readOnly: true",
          effect: "Keeps strictly necessary cookies always enabled and locked",
        },
        {
          name: "onConsent / onChange",
          effect: "Checks CookieConsent.acceptedCategory('analytics') to gate features",
        },
      ],
      keyEvents: [
        {
          name: "onFirstConsent / onChange",
          when: "Fires on initial consent and whenever preferences change",
        },
      ],
      practicalNotes: [
        "Let CookieConsent own consent UI & gating while js-cookie handles reading, writing, and deleting cookies.",
      ],
      combinationExample:
        "In the Cookie Consent recipe, rejecting categories deletes demo cookies via js-cookie and blocks dummy trackers.",
      lifecycleAndPitfalls: [
        "Closing a banner is not consent management — always gate optional scripts on consent state.",
      ],
      accessibilityAndMobile: [
        "Includes focus trapping, keyboard navigation, and multi-language copy support.",
      ],
      suitableFor: ["Self-hosted MIT consent management"],
      notSuitableFor: ["Enterprise managed CMPs requiring centralized legal audit logs"],
      noPluginAlternative:
        "A custom <dialog> + cookie flag works for minimal needs, but A11y and category management add up fast.",
      tryItTasks: [
        "In the Cookie Consent recipe, click Reject All, verify analytics is blocked, then enable Analytics only.",
      ],
    },
  },
  "ion-rangeslider": {
    shortDesc:
      "jQuery dual-handle range slider with currency prefixes, tick grids, and touch/keyboard support.",
    useCases: ["EC price-range filters", "Budget and area range searches"],
    edition: "Standard",
    lineage: "Classic jQuery range slider by IonDen (jQuery-free alternative: noUiSlider)",
    freeScope: ALL_FREE,
    paidExtensions: NONE,
    maintenanceFact: "2.6.0 released on 2026-10-18; actively maintained.",
    jqVer: "3.8.0",
    guide: {
      oneLiner:
        "A jQuery slider enabling intuitive dual-handle min/max range input with formatted currency units and grids.",
      realWorldScenes: ["E-commerce price range filters", "Numeric bound controls in search forms"],
      installAndOrder: [
        "1. Load ion.rangeSlider.min.css",
        "2. Load jquery.min.js",
        "3. Load ion.rangeSlider.min.js",
      ],
      keyOptions: [
        { name: "type: 'double'", effect: "Enables dual min/max range handles" },
        {
          name: "prefix / postfix / grid",
          effect: "Displays currency symbols, units, and step ticks",
        },
      ],
      keyEvents: [
        {
          name: "onChange / onFinish(data)",
          when: "Provides data.from and data.to during drag or on release",
        },
      ],
      practicalNotes: [
        "Pair sliders with quick preset buttons or numeric inputs for exact values.",
      ],
      combinationExample: "Drives live product filtering by price range in the standalone demo.",
      lifecycleAndPitfalls: [
        "Update programmatically via $el.data('ionRangeSlider').update({ from, to }) and clean up with .destroy().",
      ],
      accessibilityAndMobile: ["Supports touch dragging and keyboard arrow adjustments."],
      suitableFor: ["Dual-handle min/max filtering for price, score, or area"],
      notSuitableFor: ["Single-value sliders (native <input type='range'> is enough)"],
      noPluginAlternative:
        "Native <input type='range'> for single values, or two <input type='number'> fields for ranges.",
      tryItTasks: [
        "Drag both price handles in the demo and watch the matching product count update live.",
      ],
    },
  },
};

export function localizeLibrary(lib: LibraryEntry, lang: Locale): LibraryEntry {
  if (lang === "ja") return lib;
  const core = LIBRARIES_CORE_EN[lib.id];
  if (core) {
    return {
      ...lib,
      shortDesc: core.shortDesc,
      useCases: core.useCases,
      edition: core.edition ?? lib.edition,
      lineage: core.lineage,
      freeScope: core.freeScope,
      paidExtensions: core.paidExtensions,
      maintenanceFact: core.maintenanceFact,
      demoVerification: {
        ...lib.demoVerification,
        jqueryVersion: core.jqVer ?? lib.demoVerification.jqueryVersion,
      },
      detailGuide: core.guide,
    };
  }
  const cat = LIBRARIES_CATALOG_EN[lib.id];
  if (cat) {
    return {
      ...lib,
      shortDesc: cat.shortDesc,
      useCases: cat.useCases,
      edition: cat.edition ?? lib.edition,
      lineage: cat.lineage,
      freeScope: cat.freeScope,
      paidExtensions: cat.paidExtensions,
      maintenanceFact: cat.maintenanceFact,
      demoVerification: {
        ...lib.demoVerification,
        jqueryVersion: cat.jqVer ?? lib.demoVerification.jqueryVersion,
      },
    };
  }
  return lib;
}
