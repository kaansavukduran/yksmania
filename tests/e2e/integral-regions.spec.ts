import { expect, test } from "@playwright/test";
import { integralBoundsExampleTitle, integralBoundsTitle, integralRegionsExampleTitle, integralRegionsTitle } from "../../src/learning/integralRegions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "ayt-belirli-integral", topic: "detail-478", title: integralBoundsTitle, example: integralBoundsExampleTitle, question: 23,
    slider: "Ara yüksekliğin payı", expected: "Çizginin alanı 6,5 birim².", step: "Üst toplam" },
  { lesson: "ayt-alan-riemann", topic: "detail-479", title: integralRegionsTitle, example: integralRegionsExampleTitle, question: 25,
    slider: "f üçgeninin yüksekliği", expected: "İşaretli toplam 6 birim².", step: "f − h" },
];

for (const item of cases) {
  test(`${item.title} ders ve Kopya Kağıdı’nda çevrimdışı açılır`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const source = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = source.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const question = source.getByRole("listitem").filter({ hasText: `2018 AYT · Matematik · ${item.question}. soru` });
    await expect(question.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=31"]')).toHaveCount(1);
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: item.title, exact: true }).click();
    const selector = `[data-section-figure="${item.title}"]`;
    const figure = page.locator(selector).first();
    await figure.getByRole("slider", { name: item.slider, exact: true }).press("End");
    await expect(figure).toContainText(item.expected);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText(item.step);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = figure.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath("integral-320.png") });
    await page.goto(`./#/cheatsheets?topic=${item.topic}`);
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
