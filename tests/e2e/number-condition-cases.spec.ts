import { expect, test } from "@playwright/test";
import { divisionChoiceExampleTitle, divisionChoiceTitle, primePairExampleTitle, primePairTitle } from "../../src/learning/numberConditionCases";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("asal ve bölünebilme adayları ilgili ders ve Kağıtlarda çevrimdışı sınanır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = (title: string) => `[data-section-figure="${title}"]`;
  const sourceUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=25";
  async function openFigure(lesson: string, title: string) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const source = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
    const more = source.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    await expect(source.locator(`a[href="${sourceUrl}"]`)).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: title, exact: true }).click();
    return page.locator(selector(title)).first();
  }

  const prime = await openFigure("asal-sayilar", primePairTitle);
  await expect(prime).toContainText("Birinci eşitlik z = 22. İkinci eşitlik z = 10.");
  const nextPrime = prime.getByRole("button", { name: "İleri", exact: true });
  for (let i = 0; i < 4; i++) await nextPrime.press("Enter");
  await expect(prime).toContainText("Birinci eşitlik z = 13. İkinci eşitlik z = 13.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector(primePairTitle), explore: true })).issues).toEqual([]);

  const division = await openFigure("bolme-bolunebilme", divisionChoiceTitle);
  await expect(division).toContainText("28 seçilen koşulu ve eşitliği sağlıyor.");
  const next = division.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(division).toContainText("70 seçilen koşulu sağlamıyor.");
  await next.press("Enter");
  await expect(division).toContainText("20 seçilen koşulu ve eşitliği sağlıyor.");
  await next.press("Enter");
  await expect(division).toContainText("Toplam 14 olamaz.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector(divisionChoiceTitle), explore: true })).issues).toEqual([]);
  const diagram = division.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("bolunme-adayi-320.png") });

  for (const [topic, title, figure] of [
    ["detail-197", primePairExampleTitle, primePairTitle],
    ["detail-200", divisionChoiceExampleTitle, divisionChoiceTitle],
  ]) {
    await page.goto(`./#/cheatsheets?topic=${topic}`);
    const example = page.locator(".worked-example").filter({ hasText: title });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector(figure)).getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
