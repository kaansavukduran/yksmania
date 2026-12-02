import { expect, test } from "@playwright/test";
import { polygonExampleTitle, polygonTitle, sweepExampleTitle, sweepTitle } from "../../src/learning/sweepAndPolygons";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "tyt-geo-daire-040", title: sweepTitle, example: sweepExampleTitle, q: 36, parameter: "Sileceğin dönüş açısı (derece)",
    start: "Taranan pay %50.", end: "Taranan pay %75." },
  { lesson: "tyt-geo-cokgenler-032", title: polygonTitle, example: polygonExampleTitle, q: 37, parameter: "Dış çokgenin kenar sayısı",
    start: "Aranan parça 66°.", end: "Aranan parça 81°." },
];

for (const item of cases) {
  test(`${item.title} dar ekranda ve çevrimdışı çalışır`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const record = patterns.getByRole("listitem").filter({ hasText: new RegExp(`2018 TYT · .* · ${item.q}[.] soru`) });
    await expect(record.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=32"]')).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
    await contents.getByRole("button", { name: item.title, exact: true }).press("Enter");
    const selector = `[data-section-figure="${item.title}"]`;
    const model = page.locator(selector).first();
    if (item.title === polygonTitle) {
      const next = model.getByRole("button", { name: "İleri", exact: true });
      await next.press("Enter");
      await expect(model).toContainText("V’deki fark 32°.");
      await next.press("Enter");
    }
    await expect(model).toContainText(item.start);
    await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("booklet-values.png"));
    await model.getByRole("slider", { name: item.parameter, exact: true }).press("End");
    await expect(model).toContainText(item.end);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    await captureStudyDiagram(page, model.getByRole("img"), info.outputPath("model.png"));
    await page.goto(`./#/cheatsheets?topic=topic-${item.lesson}`);
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img").first()).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
