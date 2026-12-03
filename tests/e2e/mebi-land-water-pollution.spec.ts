import { expect, test } from "@playwright/test";
import { landWaterPollutionTitle } from "../../src/learning/mebiLandWaterPollution";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("links six soil and water pollutants to transport and prevention offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=doga-ve-kimya", ".guide-section"],
    ["./#/cheatsheets?topic=detail-166", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${landWaterPollutionTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    for (const [index, [pollutant, pathway, destination]] of [
      ["Plastik", "Parça taşınması", "Dere"],
      ["Fosfat girdisi", "Yüzey akışı", "Göl"],
      ["Atık yağ", "Drenaj", "Su yüzeyi"],
      ["Metal iyonu", "Sızma", "Yer altı"],
      ["Atık pil", "Sızıntı", "Toprak"],
      ["Tesis atığı", "Atık su", "Alıcı su"],
    ].entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      for (const label of [pollutant, pathway, destination]) {
        await expect(drawing.getByText(label, { exact: true })).toBeVisible();
      }
    }
    const table = page.locator(section).filter({
      has: page.getByRole("heading", { name: landWaterPollutionTitle, exact: true }),
    }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(7);
    await expect(table.getByRole("row").nth(5).locator(".guide-table-cell-value")).toHaveText([
      "Atık pil", "Sızıntı", "Pil türüne uygun ayrı toplama yolunu kullan.",
    ]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
