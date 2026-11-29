import { expect, test } from "@playwright/test";
import { LIBRARIES } from "../src/data/libraries";
import { RECIPES } from "../src/data/recipes";
import { UI_PARTS } from "../src/data/ui-parts";

const JAPANESE_CHAR_RE = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;

const STATIC_ROUTES = [
  "/",
  "/getting-started/",
  "/ui-parts/",
  "/libraries/",
  "/recipes/",
  "/frameworks/",
  "/comparisons/",
  "/learning-paths/",
  "/glossary/",
  "/policy/",
];

const ALL_ROUTES = [
  ...STATIC_ROUTES,
  ...UI_PARTS.map((p) => `/ui-parts/${p.slug}/`),
  ...RECIPES.map((r) => `/recipes/${r.slug}/`),
  ...LIBRARIES.map((l) => `/libraries/${l.slug}/`),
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

function stripHiddenHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<pre[\s\S]*?<\/pre>/gi, " ")
    .replace(/<code[\s\S]*?<\/code>/gi, " ")
    .replace(/<a[^>]*aria-label="Switch language"[^>]*>[\s\S]*?<\/a>/gi, " ")
    .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, "\n");
}

test.describe("i18n regression: strict EN / JA separation", () => {
  test("All 111 English routes contain zero unintended Japanese characters in rendered HTML", async ({
    request,
  }) => {
    for (const route of ALL_ROUTES) {
      const res = await request.get(route);
      expect(res.status(), `EN route ${route} status`).toBe(200);
      const html = await res.text();
      expect(html, `EN route ${route} html lang`).toContain('<html lang="en">');
      const visible = stripHiddenHtml(html);
      const leaks = visible
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l && JAPANESE_CHAR_RE.test(l));
      expect(leaks, `EN route ${route} leaked Japanese text`).toEqual([]);
    }
  });

  test("All 111 Japanese routes (/ja/...) render Japanese content with zero English UI chrome leaks", async ({
    request,
  }) => {
    for (const route of ALL_ROUTES) {
      const jaRoute = route === "/" ? "/ja/" : `/ja${route}`;
      const res = await request.get(jaRoute);
      expect(res.status(), `JA route ${jaRoute} status`).toBe(200);
      const html = await res.text();
      expect(html, `JA route ${jaRoute} html lang`).toContain('<html lang="ja">');
      const visible = stripHiddenHtml(html);
      expect(visible, `JA route ${jaRoute} should contain Japanese text`).toMatch(JAPANESE_CHAR_RE);
      for (const phrase of FORBIDDEN_EN_UI_ON_JA) {
        expect(visible, `JA route ${jaRoute} leaked English UI phrase: "${phrase}"`).not.toContain(
          phrase,
        );
      }
    }
  });

  test("Browser DOM check on key EN & JA routes plus desktop 1024px & 1280px header visibility", async ({
    page,
  }) => {
    for (const width of [1024, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      await expect(page.locator("header .header-nav")).toBeVisible();
      const homeLangBox = await page
        .locator('header a[aria-label="Switch language"]')
        .boundingBox();
      expect(homeLangBox).not.toBeNull();
      expect(homeLangBox!.x + homeLangBox!.width).toBeLessThanOrEqual(width);

      await page.goto("/libraries/");
      await expect(page.locator("header .header-nav")).toBeVisible();
      const langBox = await page.locator('header a[aria-label="Switch language"]').boundingBox();
      const themeBox = await page.locator("#theme-toggle-btn").boundingBox();
      expect(langBox).not.toBeNull();
      expect(themeBox).not.toBeNull();
      expect(langBox!.x + langBox!.width).toBeLessThanOrEqual(width);
      expect(themeBox!.x + themeBox!.width).toBeLessThanOrEqual(width);
    }

    for (const route of ["/", "/libraries/", "/libraries/select2/", "/recipes/advanced-search/"]) {
      await page.goto(route);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      const leaked = await page.evaluate(() => {
        const jp = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;
        const out: string[] = [];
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
          out.push(text.slice(0, 120));
        }
        return out;
      });
      expect(leaked, `Browser DOM on ${route} leaked Japanese`).toEqual([]);
    }
  });
});
