import { expect, test } from "@playwright/test";

test.describe("Query Arrival bilingual site & real demos", () => {
  test("English default `/` and Japanese `/ja/` load cleanly with theme & search", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveTitle(/Query Arrival/);
    await expect(page.locator("main h1, .sora-headline").first()).toContainText("jQuery");

    // Live hero search finds Select2
    await page.fill("#hero-search-input", "Select2");
    await expect(page.locator("#hero-search-results")).toContainText("Select2");

    // Switch to Japanese via header link
    await page.click('header a[href="/ja/"]');
    await expect(page).toHaveURL(/\/ja\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    await expect(page.locator("h1")).toContainText("jQuery");
  });

  test("Library directory filters accurately by keyword and jQuery relation", async ({ page }) => {
    await page.goto("/libraries/");
    const initialText = await page.locator("#lib-count").textContent();
    expect(initialText).toContain("79");

    await page.fill("#lib-q", "Bulma");
    await expect(page.locator("#lib-count")).toContainText("1");
    await expect(page.locator("#lib-grid")).toContainText("Bulma");

    await page.click("#lib-reset");
    await page.selectOption("#lib-rel", "required");
    await expect(page.locator("#lib-count")).not.toContainText("79");
  });

  test("Recipe A: X-style Advanced Search filters 55 mock posts inside iframe", async ({
    page,
  }) => {
    await page.goto("/recipes/advanced-search/");
    const frame = page.frameLocator('iframe[src*="/demo-frame/recipe-advanced-search"]');
    await expect(frame.locator("#x-count")).toContainText("55件");

    await frame.locator("#btn-open-modal").click();
    await frame.locator("#f-phrase").fill("happy hour");
    await frame.locator("#btn-run-search").click();

    await expect(frame.locator("#x-count")).toContainText("検索結果: 2件");
    await expect(frame.locator("#x-query-preview")).toContainText('"happy hour"');

    // Remove chip restores all 55 posts
    await frame.locator(".x-chip button").first().click();
    await expect(frame.locator("#x-count")).toContainText("55件");
  });

  test("Recipe B: Sheets-style Spreadsheet recalculates KPIs, adds rows, and persists to localStorage", async ({
    page,
  }) => {
    await page.goto("/recipes/spreadsheet-app/");
    const frame = page.frameLocator('iframe[src*="/demo-frame/recipe-spreadsheet"]');
    await expect(frame.locator("#kpi-rows")).toHaveText("5");
    await expect(frame.locator("#kpi-qty")).toHaveText("120");
    await expect(frame.locator("#kpi-rev")).toHaveText("¥556,900");
    await expect(frame.locator("#spreadsheet")).not.toContainText("#ERROR");
    await expect(frame.locator("#spreadsheet")).toContainText("153600");

    await frame.locator("#sp-add-row").click();
    await expect(frame.locator("#kpi-rows")).toHaveText("6");
    await expect(frame.locator("#kpi-qty")).toHaveText("121");
    await expect(frame.locator("#kpi-rev")).toHaveText("¥557,900");

    // Export CSV, delete a row so live sheet changes, then reimport: totals & row count must be restored
    await frame.locator("#sp-export-csv").click();
    await frame.locator("details summary").click();
    await expect(frame.locator("#csv-preview")).toHaveValue(/153600/);
    await frame.locator("#sp-del-row").click();
    await expect(frame.locator("#kpi-rows")).toHaveText("5");
    await expect(frame.locator("#kpi-rev")).toHaveText("¥556,900");
    await frame.locator("#sp-import-text").click();
    await expect(frame.locator("#kpi-rows")).toHaveText("6");
    await expect(frame.locator("#kpi-rev")).toHaveText("¥557,900");
    await expect(frame.locator("#spreadsheet")).not.toContainText("#ERROR");

    await frame.locator("#sp-save").click();
    await expect(frame.locator("#sp-msg")).toContainText("localStorage");

    // Reload page and confirm 6 rows restored
    await page.reload();
    const frameAfter = page.frameLocator('iframe[src*="/demo-frame/recipe-spreadsheet"]');
    await expect(frameAfter.locator("#kpi-rows")).toHaveText("6");
  });

  test("Recipe Cookie Consent blocks dummy analytics before consent", async ({ page }) => {
    await page.goto("/recipes/cookie-consent/");
    const frame = page.frameLocator('iframe[src*="/demo-frame/recipe-cookie-consent"]');
    await frame.locator("#btn-fire-analytics").click();
    await expect(frame.locator("#cc-log")).toContainText("BLOCKED");
  });

  test("Mobile viewport has no horizontal page overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/libraries/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);
  });
});
