import { expect, test } from "@playwright/test";
import { lewisDiatomicTitle, peroxideLewisExample, peroxideLewisStep } from "../../src/learning/lewisDiatomic";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("switches between oxygen and peroxide without changing offline learning evidence", async ({ context, page }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=kimyasal-turler-lewis", ".guide-section"], ["./#/cheatsheets?topic=detail-152", ".cheat-section"]]) {
    await page.goto(route);
    const selector = `${section} figure[data-section-figure="${lewisDiatomicTitle}"]`;
    const figure = page.locator(selector);
    await expect(figure).toContainText("O₂: 4 ortak + 8 yalnız = 12 değerlik elektronu");
    await figure.getByRole("button", { name: "O₂²⁻", exact: true }).press("Enter");
    await expect(figure).toContainText("O₂²⁻: 2 ortak + 12 yalnız = 14 değerlik elektronu");
    await expect(figure).toContainText("Bağ mertebesi 1");
    await expect(figure.locator("svg")).toContainText("2−");
    if (section === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), testInfo.outputPath("peroxide-diagram.png"));
    await figure.locator("svg").getByText("N₂", { exact: true }).click();
    await expect(figure).toContainText("N₂: 6 ortak + 4 yalnız = 10 değerlik elektronu");
    await figure.getByRole("button", { name: "OH⁻", exact: true }).press("Space");
    await expect(figure).toContainText("H çevresi 2, O çevresi 8 elektron");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      expect((await page.evaluate(svgLayoutAudit, { scope: selector, figuresOnly: true, explore: true })).issues).toEqual([]);
    }
    const example = page.locator(".worked-example").filter({ has: page.locator("summary", { hasText: peroxideLewisExample.title }) });
    const stepFigure = example.locator(`figure[data-section-figure="${peroxideLewisStep}"]`);
    await expect(stepFigure).toBeHidden();
    await example.locator("summary").first().click();
    if (section === ".guide-section") await example.getByRole("button", { name: "Çözümün tamamını göster" }).click();
    else await example.getByText("Çözümü adım adım gör", { exact: true }).click();
    await expect(stepFigure).toBeVisible();
    await expect(stepFigure).toContainText("14 değerlik elektronu");
  }
  expect(learning(await storage(page))).toEqual(before);
});
