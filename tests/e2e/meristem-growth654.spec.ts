import { expect, test } from "@playwright/test";
import { plantSystemsTitle, primaryTissuesTitle } from "../../src/learning/meristemGrowthEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("links plant systems and primary tissues offline while retaining the root section", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=ayt-meristem-doku", ".guide-section"],
    ["cheatsheets?topic=detail-342", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, key, phrases] of [
      [plantSystemsTitle, "bitki", ["Sürgün sistemi", "kaliptranın gerisinde", "çapı artabilir"]],
      [primaryTissuesTitle, "dokular", ["Bölünme iki yavru hücre", "hücre sayısının artması gerekmez", "birincil iletim dokusu prokambiyumdan"]],
    ] as const) {
      const selector = `${surface} figure[data-section-figure="${title}"]`;
      const figure = page.locator(selector);
      for (const [index, phrase] of phrases.entries()) {
        if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(figure).toContainText(phrase);
        expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
        if (surface === ".guide-section" && index !== 1) {
          await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`${key}-${index}-320.png`));
        }
      }
    }
    await expect(page.locator(`${surface} figure[data-section-figure="Kök ucundaki sıralı bölgeler"]`).getByRole("img")).toBeVisible();
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${primaryTissuesTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
