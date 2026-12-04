import { expect, test } from "@playwright/test";
import { ovarianAnatomyTitle } from "../../src/learning/oviductAnatomy";
import { testisLocationTitle } from "../../src/learning/sectionFigures/testisLocationFigure";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads pancreatic routes and gonad anatomy in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(85_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, pancreas, male, female] of [
    [".guide-section", "lesson?id=endokrin-pankreas", "lesson?id=erkek-ureme-organlari", "lesson?id=ureme-kadin-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-296", "cheatsheets?topic=detail-321", "cheatsheets?topic=detail-322"],
  ]) {
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    await page.goto(`./#/${pancreas}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const outputs = page.locator(selector("Aynı organın iki farklı çıkışı"));
    await expect(outputs.getByRole("img")).toContainText("Kanal → duodenum");
    await expect(outputs).toContainText("Enzimler kanalla lümene, hormonlar kana gider.");
    const cycle = page.locator(selector("Karşıt hormonlar ve negatif geri bildirim"));
    await expect(cycle.getByRole("img")).toContainText("İnsülin ↑");
    await cycle.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(cycle.getByRole("img")).toContainText("Glukagon ↑");
    await expect(cycle).toContainText("kas glikojeni kana serbest glikoz vermez");

    await page.goto(`./#/${male}`);
    const location = page.locator(selector(testisLocationTitle));
    await expect(location.getByRole("img")).toContainText("Gövde sınırı");
    await expect(location.getByRole("img")).toContainText("Skrotum");
    await location.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(location.getByRole("img")).toContainText("Toplardamar ağı");
    await expect(location).toContainText("Atardamar testise kan getirir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(testisLocationTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, location.getByRole("img"), info.outputPath("testis-damar-320.png"));

    await page.goto(`./#/${female}`);
    const ovary = page.locator(selector(ovarianAnatomyTitle));
    await expect(ovary.getByRole("img")).toContainText("Yumurtalık");
    await ovary.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(ovary.getByRole("img")).toContainText("Yumurta kanalı");
    await expect(ovary).toContainText("kapalı bir boruyla bağlı değildir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(ovarianAnatomyTitle), figuresOnly: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
