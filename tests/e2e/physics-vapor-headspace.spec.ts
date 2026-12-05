import { expect, test } from "@playwright/test";
import { vaporHeadspaceExampleTitle, vaporHeadspaceTitle } from "../../src/learning/mebiVaporHeadspace";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("doygun buhar ile kuru hava katkısı iki kap halinde çevrimdışı okunur", async ({ page, context }, info) => {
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
    const scope = `${surface} > figure[data-section-figure="${vaporHeadspaceTitle}"]`;
    const figure = page.locator(scope);
    const degrees = figure.getByRole("slider", { name: "Sıcaklık", exact: true });
    await expect(figure.getByText("25 °C. Su buharı 3,17 kPa. Kuru hava 0 kPa.", { exact: true })).toBeVisible();
    await degrees.press("End");
    await expect(figure.getByText("Gösterge toplamı 12,33 kPa.", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText("50 °C. Su buharı 12,33 kPa. Kuru hava 86,71 kPa.", { exact: true })).toBeVisible();
    const drawing = figure.getByRole("img");
    await expect(drawing.getByText("Toplam 99,04 kPa", { exact: true })).toBeVisible();
    await expect(drawing.locator("circle.sf-dot")).toHaveCount(18);
    await expect(drawing.locator("circle.sf-dot-hollow")).toHaveCount(6);
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("su-buhar-hava.png"));
    const example = page.locator(".worked-example").filter({ hasText: vaporHeadspaceExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${vaporHeadspaceTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
