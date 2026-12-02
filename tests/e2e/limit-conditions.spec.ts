import { expect, test } from "@playwright/test";
import {
  continuityJointsExampleTitle, continuityJointsTitle,
  quotientLimitExampleTitle, quotientLimitTitle, rationalizationScope,
} from "../../src/learning/limitConditions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("sıfır payda ve iki birleşim noktası çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=ayt-limit-sureklilik");
  const source = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = source.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  await expect(source.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=29"]')).toHaveCount(2);
  const selector = (title: string) => `[data-section-figure="${title}"]`;
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: quotientLimitTitle, exact: true }).click();
  const ratio = page.locator(selector(quotientLimitTitle)).first();
  const limit = ratio.getByRole("slider", { name: "Ortak limit", exact: true });
  await expect(ratio).toContainText("Farkın limiti 0 − 0 = 0. Bölümün limiti 2.");
  await limit.press("End");
  await expect(ratio).toContainText("Farkın limiti 2 − 2 = 0. Bölümün limiti 1.");

  await contents.getByRole("button", { name: continuityJointsTitle, exact: true }).click();
  const joints = page.locator(selector(continuityJointsTitle)).first();
  const slope = joints.getByRole("slider", { name: "Orta parçanın eğimi a", exact: true });
  await expect(joints).toContainText("Sağ uçta orta parça 6, dış dalın limiti 3.");
  await joints.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await slope.press("ArrowLeft");
  await expect(joints).toContainText("İki birleşim de sürekli.");
  await slope.press("Home");
  await expect(joints).toContainText("Sağ uçta orta parça 0, dış dalın limiti 3.");

  for (const [fig, title, filename] of [
    [ratio, quotientLimitTitle, "limit-320.png"], [joints, continuityJointsTitle, "sureklilik-320.png"],
  ] as const) {
    expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), explore: true })).issues).toEqual([]);
    const diagram = fig.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath(filename) });
  }

  await page.goto("./#/cheatsheets?topic=detail-474");
  for (const [exampleTitle, figure] of [
    [quotientLimitExampleTitle, quotientLimitTitle], [continuityJointsExampleTitle, continuityJointsTitle],
  ]) {
    const example = page.locator(".worked-example").filter({ hasText: exampleTitle });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector(figure)).getByRole("img")).toBeVisible();
  }
  const previous = page.locator(".worked-example").filter({ has: page.locator("summary").getByText("Eşlenik", { exact: true }) });
  await previous.locator(":scope > summary").press("Enter");
  await expect(previous).toContainText(rationalizationScope);
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
