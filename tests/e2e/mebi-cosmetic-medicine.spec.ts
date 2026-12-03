import { expect, test } from "@playwright/test";
import { cosmeticLabelTitle, medicineFormsTitle, medicineLabelTitle } from "../../src/learning/mebiCosmeticMedicine";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares cosmetic label roles and four illustrated medicine forms offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=polimer-kozmetik-ilac", ".guide-section"],
    ["./#/cheatsheets?topic=detail-192", ".cheat-section"],
  ]) {
    await page.goto(route);
    for (const title of ["Kozmetikte amaç ve bileşen rolü", "Farmasötik biçim neden değişir?", medicineLabelTitle]) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(5);
    }
    await expect(page.getByText("Aynı biçimdeki tabletler aynı bilgi verir mi?", { exact: true })).toBeVisible();
    for (const [title, labels] of [
      [cosmeticLabelTitle, ["Mikrobiyal dayanım", "Görünüm", "Koku", "Doku ve kararlılık"]],
      [medicineFormsTitle, ["Ölçülü sunum", "Hacimle ölçüm", "Yüzeye uygulama", "Uygun uygulama yolu"]],
    ] as const) {
      const scope = `${section} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      const svg = figure.getByRole("img");
      for (const [index, label] of labels.entries()) {
        if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(svg.getByText(label, { exact: true })).toBeVisible();
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
