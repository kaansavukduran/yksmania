import { expect, test } from "@playwright/test";
import { boilingExternalPressureTitle, boilingKettleSource, boilingKettleTitle } from "../../src/learning/mebiBoilingPressure";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares pressure thresholds and inspects the real kettle photo offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=kaynama-bagil-nem", ".guide-section"],
    ["./#/cheatsheets?topic=detail-164", ".cheat-section"],
  ]) {
    await page.goto(route);
    const photo = page.getByRole("figure", { name: boilingKettleTitle, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(534);
    await expect(page.getByRole("link", { name: /Jakub T\. Jankiewicz/ })).toHaveAttribute("href", boilingKettleSource);
    const open = page.getByRole("button", { name: `${boilingKettleTitle}: görseli büyüt`, exact: true });
    await open.press("Enter");
    await expect(page.getByRole("dialog", { name: boilingKettleTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();

    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: "Alçak basınç ve düdüklü tencere", exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("columnheader")).toHaveText(["Dış basınç (mmHg)", "Kaynama sıcaklığı (°C)", "Veri temeli"]);
    await expect(table.getByRole("row").nth(1).locator(".guide-table-cell-value")).toHaveText(["760", "100", "Normal kaynama noktası"]);
    await expect(table.getByRole("row").nth(2).locator(".guide-table-cell-value")).toHaveText(["720", "98,5", "NIST eğrisinden yaklaşık değer"]);
    await expect(table.getByRole("row").nth(3).locator(".guide-table-cell-value")).toHaveText(["700", "97,7", "NIST eğrisinden yaklaşık değer"]);
    await expect(table.getByRole("row").nth(4).locator(".guide-table-cell-value")).toHaveText(["660", "96,1", "NIST eğrisinden yaklaşık değer"]);

    const example = page.locator(".worked-example").filter({ has: page.locator("summary").filter({ hasText: "98 °C’de iki açık kaptan hangisi kaynar?" }) });
    await example.locator("summary").first().press("Enter");
    if (section === ".guide-section") {
      await example.getByRole("button", { name: "İlk adımı göster", exact: true }).press("Enter");
    } else {
      await example.locator("summary").filter({ hasText: "Çözümü adım adım gör" }).press("Enter");
    }
    const scope = `.worked-example figure[data-section-figure="${boilingExternalPressureTitle}"]`;
    const chart = example.locator(`figure[data-section-figure="${boilingExternalPressureTitle}"]`);
    await expect(chart).toContainText("760 mmHg’de saf su yaklaşık 100 °C’de kaynar.");
    await chart.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(chart).toContainText("720 mmHg’de saf su yaklaşık 98,5 °C’de kaynar.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
