import { expect, test } from "@playwright/test";

const JAPANESE_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;

const ROUTES = [
  "/",
  "/getting-started/",
  "/ui-parts/",
  "/ui-parts/select/",
  "/ui-parts/modal/",
  "/ui-parts/breadcrumb-tabs-accordion/",
  "/libraries/",
  "/libraries/jquery/",
  "/libraries/select2/",
  "/libraries/datatables/",
  "/libraries/jspreadsheet-ce/",
  "/libraries/bulma/",
  "/libraries/sweetalert2/",
  "/libraries/handsontable/",
  "/libraries/swiper/",
  "/recipes/",
  "/recipes/advanced-search/",
  "/recipes/spreadsheet-app/",
  "/recipes/order-admin/",
  "/recipes/booking-calendar/",
  "/recipes/ec-product/",
  "/recipes/cookie-consent/",
  "/frameworks/",
  "/comparisons/",
  "/learning-paths/",
  "/glossary/",
  "/policy/",
];

const FORBIDDEN_EN_UI_ON_JA = [
  "verified library entries",
  "npm Evidence",
  "Deep Dives",
  "UI PARTS",
  "RECIPES (",
  "LIBRARIES (",
  "Option / API",
  "npm / Version",
  "Official Links",
  "All Recipes",
  "All categories",
  "All levels",
  "All licenses",
  "Reset filters",
  "libraries matched",
  "Live Demo",
  "Deep Dive",
  "jQuery Required",
  "jQuery Optional",
  "No jQuery",
  "Permissive OSS",
  "On this page",
  "Read Next",
  "Compare With",
  "Used in Recipes",
  "No matching entries",
  "No matches found",
];

test.describe("i18n regression: strict EN / JA separation", () => {
  test("English routes contain zero unintended Japanese characters in visible UI & content", async ({
    page,
  }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      const title = await page.title();
      expect(title, `EN title on ${route} leaked Japanese: ${title}`).not.toMatch(JAPANESE_CHAR_RE);

      const leakedLines = await page.evaluate(() => {
        const jp = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;
        const leaks: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          const text = (node.textContent || "").trim();
          if (!text || !jp.test(text)) continue;
          const el = node.parentElement;
          if (!el) continue;
          if (
            el.closest("script, style, pre, code, .demo-log-list, a[aria-label='Switch language']")
          )
            continue;
          leaks.push(text.slice(0, 120));
        }
        return leaks;
      });

      expect(leakedLines, `EN route ${route} leaked Japanese text`).toEqual([]);
    }
  });

  test("Japanese routes (/ja/...) render Japanese content with zero English UI chrome leaks", async ({
    page,
  }) => {
    for (const route of ROUTES) {
      const jaRoute = route === "/" ? "/ja/" : `/ja${route}`;
      await page.goto(jaRoute);
      await expect(page.locator("html")).toHaveAttribute("lang", "ja");

      const visibleText = await page.evaluate(() => {
        const parts: string[] = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node: Node | null;
        while ((node = walker.nextNode())) {
          const text = (node.textContent || "").trim();
          if (!text) continue;
          const el = node.parentElement;
          if (!el) continue;
          if (
            el.closest("script, style, pre, code, .demo-log-list, a[aria-label='Switch language']")
          )
            continue;
          parts.push(text);
        }
        return parts.join("\n");
      });

      expect(visibleText, `JA route ${jaRoute} should contain Japanese text`).toMatch(
        JAPANESE_CHAR_RE,
      );

      for (const phrase of FORBIDDEN_EN_UI_ON_JA) {
        expect(
          visibleText,
          `JA route ${jaRoute} leaked English UI phrase: "${phrase}"`,
        ).not.toContain(phrase);
      }
    }
  });

  test("Desktop 1280px header actions (language switch & theme toggle) are not clipped", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/libraries/");
    const langBox = await page.locator('header a[aria-label="Switch language"]').boundingBox();
    const themeBox = await page.locator("#theme-toggle-btn").boundingBox();
    expect(langBox).not.toBeNull();
    expect(themeBox).not.toBeNull();
    expect(langBox!.x + langBox!.width).toBeLessThanOrEqual(1280);
    expect(themeBox!.x + themeBox!.width).toBeLessThanOrEqual(1280);
  });
});
