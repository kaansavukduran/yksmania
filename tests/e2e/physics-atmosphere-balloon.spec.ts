import { expect, test } from "@playwright/test";
import { atmosphereBalloonExampleTitle, atmosphereBalloonTitle } from "../../src/learning/mebiBarometerReadings";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("balonun aynı gazla hacmi ve çapı iki dış basınçta çevrimdışı karşılaştırılır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=basinc"],
    [".cheat-section", "cheatsheets?topic=detail-125"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${atmosphereBalloonTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByText("0 m örnek okuması 760 mmHg. Balon 3 L.", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText("1.500 m örnek okuması 650 mmHg. Balon 3,51 L.", { exact: true })).toBeVisible();
    await expect(figure.getByText("İlk hacim 3 L. İlk çapa göre çap oranı %105,3.", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("3,51 L", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("atm-esnek-balon.png"));
    const example = page.locator(".worked-example").filter({ hasText: atmosphereBalloonExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${atmosphereBalloonTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
