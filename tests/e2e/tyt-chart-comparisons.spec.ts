import { expect, test } from "@playwright/test";
import { chartOrderExampleTitle, chartOrderTitle, dualPieExampleTitle, dualPieTitle } from "../../src/learning/tytChartComparisons";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "grafik-problemleri", topic: "detail-220", page: 25, question: 14, title: chartOrderTitle, example: chartOrderExampleTitle,
    slider: "Ortak x değeri", initial: "Yükseklik sırası H < G < F.", changed: "Yükseklik sırası F < G < H.", tied: "F = G = H" },
  { lesson: "veri-analizi", topic: "detail-225", page: 27, question: 21, title: dualPieTitle, example: dualPieExampleTitle,
    slider: "Bir A topunun kütlesi (g)", initial: "A dilimi adet 108°, kütle 180°.", changed: "Top başına kütle sırası A = C < B.", tied: "C < A = B" },
];

for (const item of cases) {
  test(`${item.title} çevrimdışı ders ve Kopya Kağıdı’nda çalışır`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const ref = patterns.getByRole("listitem").filter({ hasText: new RegExp(`2018 TYT · .* · ${item.question}[.] soru`) });
    const official = `https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=${item.page}`;
    await expect(ref.locator(`a[href="${official}"]`)).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: item.title, exact: true }).click();
    const selector = `[data-section-figure="${item.title}"]`;
    const model = page.locator(selector).first();
    await expect(model).toContainText(item.initial);
    const slider = model.getByRole("slider", { name: item.slider, exact: true });
    if (item.question === 14) {
      await slider.press("ArrowRight");
      await slider.press("ArrowRight");
      await expect(model).toContainText(item.tied);
      await slider.press("End");
    } else {
      await slider.press("ArrowLeft");
      await expect(model).toContainText(item.tied);
      await slider.press("Home");
    }
    await expect(model).toContainText(item.changed);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = model.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath("grafik-320.png") });

    await page.goto(`./#/cheatsheets?topic=${item.topic}`);
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
