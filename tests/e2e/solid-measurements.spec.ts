import { expect, test } from "@playwright/test";
import { faceExampleTitle, faceTitle, tankExampleTitle, tankTitle } from "../../src/learning/solidMeasurements";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "tyt-geo-dik-prizmalar-032", title: faceTitle, example: faceExampleTitle, q: 39, parameter: "Prizmanın yüksekliği (birim)",
    initial: "94 − 12 = 82 birim²", moves: ["94 − 15 = 79 birim²", "94 − 20 = 74 birim²", "235 × 2/5 = 94 birim²"],
    changed: "370 × 2/5 = 148 birim²" },
  { lesson: "tyt-geo-silindir-koni-kure-040", title: tankTitle, example: tankExampleTitle, q: 40, parameter: "Yükseklik oranı H/h",
    initial: "R/r = √5.", moves: ["H = 6, h = 1,5 birim. H/h = 4."], changed: "H = 6, h = 1 birim. H/h = 6." },
];

for (const item of cases) {
  test(`${item.title} öğrenci ekranında ve çevrimdışı çalışır`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const record = patterns.getByRole("listitem").filter({ hasText: new RegExp(`2018 TYT · .* · ${item.q}[.] soru`) });
    await expect(record.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=33"]')).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
    await contents.getByRole("button", { name: item.title, exact: true }).press("Enter");
    const selector = `[data-section-figure="${item.title}"]`;
    const model = page.locator(selector).first();
    await expect(model).toContainText(item.initial);
    await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("first-view.png"));
    for (const value of item.moves) {
      await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(model).toContainText(value);
    }
    await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("source-values.png"));
    await model.getByRole("slider", { name: item.parameter, exact: true }).press("End");
    await expect(model).toContainText(item.changed);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    await page.goto(`./#/cheatsheets?topic=topic-${item.lesson}`);
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
