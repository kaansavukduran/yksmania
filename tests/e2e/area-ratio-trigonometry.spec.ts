import { expect, test } from "@playwright/test";
import { areaRatioExampleTitle, areaRatioTitle, trigProjectionExampleTitle, trigProjectionTitle } from "../../src/learning/areaRatioTrigonometry";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "ayt-alan-riemann", topic: "detail-479", title: areaRatioTitle, example: areaRatioExampleTitle, question: 26,
    slider: "Parabol katsayısı a", expected: "Alt alan 6, üst alan 24 birim². Üst / alt = 4." },
  { lesson: "ayt-trigonometri", topic: "detail-469", title: trigProjectionTitle, example: trigProjectionExampleTitle, question: 29,
    slider: "Açı θ (derece)", expected: "Toplamların oranı ≈ 2." },
];

for (const item of cases) {
  test(`${item.title} ders grafiği ve çözümlü örneği çevrimdışı açar`, async ({ page, context }, info) => {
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
    await expect(question.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=32"]')).toHaveCount(1);
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: item.title, exact: true }).click();
    const selector = `[data-section-figure="${item.title}"]`;
    const figure = page.locator(selector).first();
    await figure.getByRole("slider", { name: item.slider, exact: true }).press("End");
    await expect(figure).toContainText(item.expected);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = figure.getByRole("img");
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
