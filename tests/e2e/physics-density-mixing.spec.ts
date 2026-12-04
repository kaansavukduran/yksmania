import { expect, test } from "@playwright/test";
import { mixtureDensityTitle, mixtureSolutionTitle, oilAndWaterTitle } from "../../src/learning/mebiDensityMixing";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates oil layers from the density of a homogeneous mixture in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=madde-ozkutle"],
    [".cheat-section", "cheatsheets?topic=detail-115"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const oilScope = `${surface} figure[data-section-figure="${oilAndWaterTitle}"]`;
    const oil = page.locator(oilScope);
    await expect(oil.getByRole("img").getByText("Zeytinyağı", { exact: true })).toBeVisible();
    await expect(oil.getByRole("img").getByText("Su", { exact: true })).toBeVisible();
    const oilBox = await oil.getByRole("img").getByText("Zeytinyağı", { exact: true }).boundingBox();
    const waterBox = await oil.getByRole("img").getByText("Su", { exact: true }).boundingBox();
    expect(oilBox!.y).toBeLessThan(waterBox!.y);
    expect(await page.evaluate(svgLayoutAudit, { scope: oilScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const mixtureScope = `${surface} figure[data-section-figure="${mixtureDensityTitle}"]`;
    const mixture = page.locator(mixtureScope);
    const marker = mixture.getByRole("img").getByText(/^Karışım /);
    const slider = mixture.getByRole("slider", { name: /Hafif sıvı hacmi/ });
    await expect(marker).toHaveText("Karışım 1");
    const middle = (await marker.boundingBox())!;
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(marker).toHaveText("Karışım 0,96");
    const left = (await marker.boundingBox())!;
    expect(left.x + left.width / 2).toBeLessThan(middle.x + middle.width / 2);
    await expect(mixture.getByRole("listitem").filter({ hasText: "48 g / 50 cm³ = 0,96 g/cm³." })).toBeVisible();
    await slider.press("Home");
    await expect(marker).toHaveText("Karışım 1,067");
    await expect(mixture.getByRole("listitem").filter({ hasText: "Karışım işareti 1,2 g/cm³’e daha yakın." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: mixtureScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Eşit kütlelerle hangi özkütleye yaklaşılır?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${mixtureSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Karışım 0,96", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, oil.getByRole("img"), info.outputPath("su-zeytinyagi.png"));
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("karisim-ozkutle.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
