import { expect, test } from "@playwright/test";
import { fractionOfPieceExampleTitle, fractionOfPieceTitle, rootHeightExampleTitle, rootHeightTitle } from "../../src/learning/fractionAndRootComparison";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "rasyonel-sayilar", topic: "detail-202", question: 1, title: fractionOfPieceTitle, example: fractionOfPieceExampleTitle,
    slider: "Dilimdeki arkadaş sayısı", initial: "Bütüne göre pay 1/18.", changed: "Bütüne göre pay 1/30." },
  { lesson: "koklu-sayilar", topic: "detail-208", question: 3, title: rootHeightTitle, example: rootHeightExampleTitle,
    slider: "Kök içindeki sayı n", initial: "√3 ≈ 1,732 m. İşaret üst bölmenin içinde.", changed: "√6 ≈ 2,449 m. İşaret üst bölmenin dışında." },
];

for (const item of cases) {
  test(`${item.title} ders ve Kopya Kağıdı’nda çevrimdışı değişir`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const record = patterns.getByRole("listitem").filter({ hasText: new RegExp(`2018 TYT · .* · ${item.question}[.] soru`) });
    await expect(record.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=22"]')).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: item.title, exact: true }).click();
    const selector = `[data-section-figure="${item.title}"]`;
    const model = page.locator(selector).first();
    await expect(model).toContainText(item.initial);
    await model.getByRole("slider", { name: item.slider, exact: true }).press("End");
    await expect(model).toContainText(item.changed);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = model.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath("model-320.png") });
    await page.goto(`./#/cheatsheets?topic=${item.topic}`);
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
