import { expect, test } from "@playwright/test";
import { rulerMarginsExampleTitle, rulerMarginsTitle, transferBalanceExampleTitle, transferBalanceTitle } from "../../src/learning/rulerAndBalance";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "temel-kavramlar", topic: "detail-194", question: 7, sourcePage: 23, title: rulerMarginsTitle, example: rulerMarginsExampleTitle,
    slider: "Üst cetvelin kenar boşluğu (cm)", initial: "İkinci cetvelde okunan değer 4,25 cm.", changed: "İkinci cetvelde okunan değer 4,85 cm." },
  { lesson: "birinci-dereceden-denklemler", topic: "detail-203", question: 10, sourcePage: 24, title: transferBalanceTitle, example: transferBalanceExampleTitle,
    slider: "Sağa eklenen ağırlık (g)", initial: "Sol 42 g · Sağ 42 g. Terazi dengede.", changed: "Sol 48 g · Sağ 48 g. Terazi dengede." },
];

for (const item of cases) {
  test(`${item.title} ders ve Kopya Kağıdı’nda çevrimdışı çalışır`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const record = patterns.getByRole("listitem").filter({ hasText: new RegExp(`2018 TYT · .* · ${item.question}[.] soru`) });
    await expect(record.locator(`a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=${item.sourcePage}"]`)).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: item.title, exact: true }).click();
    const selector = `[data-section-figure="${item.title}"]`;
    const model = page.locator(selector).first();
    await expect(model).toContainText(item.initial);
    const slider = model.getByRole("slider", { name: item.slider, exact: true });
    if (item.title === transferBalanceTitle) {
      await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(model).toContainText("Sol 48 g · Sağ 36 g. Sol ağır.");
      await slider.press("ArrowRight");
      await slider.press("ArrowRight");
    } else {
      await slider.press("End");
    }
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
