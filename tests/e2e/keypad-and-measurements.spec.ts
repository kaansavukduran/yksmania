import { expect, test } from "@playwright/test";
import { keypadExampleTitle, keypadTitle, scalesExampleTitle, scalesTitle } from "../../src/learning/keypadAndMeasurements";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "sayi-basamaklari", topic: "detail-199", question: 23, sourcePage: 28, title: keypadTitle, example: keypadExampleTitle,
    slider: "İlk düzende basılan rakam", initial: "İlk düzende 1 olan tuş, ikinci düzende 7.", changed: "İlk düzende 9 olan tuş, ikinci düzende 6." },
  { lesson: "tyt-mat-olasilik-kaynak-036", topic: "topic-tyt-mat-olasilik-kaynak-036", question: 29, sourcePage: 30, title: scalesTitle, example: scalesExampleTitle,
    slider: "İkinci paketin kütle farkı (kg)", initial: "İki ölçümün eşit olma olasılığı %24.", changed: "Eşit ölçüm veren hata çifti yok." },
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
    const probabilities = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Ölçümdeki fark", exact: true }) });
    if (item.title === scalesTitle) {
      await expect(probabilities.getByRole("row", { name: /−1 kg.*%10/ })).toBeVisible();
      await model.getByRole("slider", { name: item.slider, exact: true }).press("ArrowRight");
      await expect(model).toContainText("İki ölçümün eşit olma olasılığı %3.");
      const highlighted = model.getByRole("img");
      await highlighted.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await highlighted.screenshot({ path: info.outputPath("matching-320.png") });
    }
    await model.getByRole("slider", { name: item.slider, exact: true }).press("End");
    await expect(model).toContainText(item.changed);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = model.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath("model-320.png") });
    await page.goto(`./#/cheatsheets?topic=${item.topic}`);
    if (item.title === scalesTitle) await expect(probabilities.getByRole("row", { name: /0 kg.*%60/ })).toBeVisible();
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
