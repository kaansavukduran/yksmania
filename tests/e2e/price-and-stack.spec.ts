import { expect, test } from "@playwright/test";
import { stackExampleTitle, stackTitle, tradeExampleTitle, tradeTitle } from "../../src/learning/priceAndStack";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "kar-zarar-problemleri", topic: "detail-214", question: 18, sourcePage: 26, title: tradeTitle, example: tradeExampleTitle,
    slider: "Konut alanı (m²)", initial: "48.000 TL.", changed: "80.000 TL." },
  { lesson: "sayi-problemleri", topic: "detail-210", question: 25, sourcePage: 28, title: stackTitle, example: stackExampleTitle,
    slider: "İkinci kulede bardak sayısı", initial: "27 cm + 30 cm = 57 cm. Sağdaki kule 17 bardak.", changed: "27 cm + 33 cm = 60 cm. Sağdaki kule 18 bardak." },
];

for (const item of cases) {
  test(`${item.title} çevrimdışı ders ve Kopya Kağıdı’na bağlı`, async ({ page, context }, info) => {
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
    const prices = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Alış (TL)", exact: true }) });
    if (item.title === tradeTitle) {
      await expect(prices.getByRole("row", { name: /1 dönüm arsa.*16.000.*20.000/ })).toBeVisible();
    }
    await model.getByRole("slider", { name: item.slider, exact: true }).press("End");
    await expect(model).toContainText(item.changed);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = model.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath("model-320.png") });
    await page.goto(`./#/cheatsheets?topic=${item.topic}`);
    if (item.title === tradeTitle) await expect(prices.getByRole("row", { name: /1 m² konut.*3.000.*4.000/ })).toBeVisible();
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
