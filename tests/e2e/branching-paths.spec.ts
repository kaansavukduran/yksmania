import { expect, test } from "@playwright/test";
import { branchingOrderExampleTitle, branchingOrderTitle, staircasePathsExampleTitle, staircasePathsTitle } from "../../src/learning/branchingPaths";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "basit-esitsizlikler", topic: "detail-204", question: 27, sourcePage: 29, title: branchingOrderTitle, example: branchingOrderExampleTitle,
    initial: "S = 4, T = 5. S + T = 9.", changed: "S = 5, T = 4. S + T = 9." },
  { lesson: "tyt-mat-binom-kaynak-035", topic: "topic-tyt-mat-binom-kaynak-035", question: 28, sourcePage: 30, title: staircasePathsTitle, example: staircasePathsExampleTitle,
    initial: "4 adım · 5 varış · 16 farklı yol.", changed: "5 adım · 6 varış · 32 farklı yol." },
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
    if (item.title === branchingOrderTitle) {
      await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(model).toContainText("Q + S + T = 11.");
    } else {
      await model.getByRole("slider", { name: "İniş adımı sayısı", exact: true }).press("End");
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
