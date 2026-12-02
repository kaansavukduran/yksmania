import { expect, test } from "@playwright/test";
import { quotientTangentExampleTitle, quotientTangentTitle } from "../../src/learning/quotientTangent";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("rasyonel eğri ve teğet çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=turev-teget");
  const source = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = source.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  const question = source.getByRole("listitem").filter({ hasText: "2018 AYT · Matematik · 21. soru" });
  await expect(question.locator('a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=30"]')).toHaveCount(1);

  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: quotientTangentTitle, exact: true }).click();
  const selector = `[data-section-figure="${quotientTangentTitle}"]`;
  const figure = page.locator(selector).first();
  const slider = figure.getByRole("slider", { name: "Parametre m", exact: true });
  await expect(figure).toContainText("m = 3. Temas noktası (3; 1).");
  await slider.press("Home");
  await expect(figure).toContainText("m = 1. Temas noktası (1; 1). Eğim -0,5 (−1/2).");
  await slider.press("End");
  await expect(figure).toContainText("m = 4. Temas noktası (4; 1). Eğim -0,125 (−1/8).");
  await expect(figure).toContainText("Teğetin y kesişimi 1,5. Eğrinin y kesişimi 2.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("bolum-ve-teget-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-476");
  const example = page.locator(".worked-example").filter({ hasText: quotientTangentExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
