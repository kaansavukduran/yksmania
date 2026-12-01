import { expect, test } from "@playwright/test";
import { slitExampleTitle, slitExtraScope, slitObservationSectionTitle, slitObservationTitle } from "../../src/learning/slitObservation";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Tek ve çift yarık farklı ölçülerle çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const selector = `[data-section-figure="${slitObservationTitle}"]`;
  await page.goto("./#/lesson?id=isik-teorileri");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: slitObservationSectionTitle, exact: true }).click();
  const figure = page.locator(selector).first();
  const slitSize = figure.getByRole("slider", { name: "Yarık ölçüsü", exact: true });
  await slitSize.press("Home");
  await expect(figure).toContainText("Komşu aydınlık saçakların aralığı orta ayara göre daha geniş.");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("Merkezdeki aydınlık bölüm orta ayara göre daha geniş.");
  await slitSize.press("End");
  await expect(figure).toContainText("Merkezdeki aydınlık bölüm orta ayara göre daha dar.");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = figure.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("tek-yarik-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-393");
  const example = page.locator(".worked-example").first();
  await expect(example.locator(":scope > summary")).toHaveText(slitExampleTitle);
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  await page.locator(".worked-example").nth(1).locator(":scope > summary").press("Enter");
  await expect(page.getByText(slitExtraScope, { exact: true })).toBeVisible();

  await page.goto("./#/academy?id=sacak-terzisinin-dar-cifti");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  const related = page.locator(".academy-example").filter({ hasText: slitObservationTitle });
  await related.locator("summary").press("Enter");
  await expect(related.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
