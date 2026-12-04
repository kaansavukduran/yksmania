import { expect, test } from "@playwright/test";
import { cylinderSolutionTitle, solidMeasures, solidMeasuresTitle } from "../../src/learning/mebiSolidMeasures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the dimensions of four solids and compares area with volume in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${solidMeasuresTitle}"]`;
    const figure = page.locator(scope);
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: solidMeasuresTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(figure.getByRole("listitem").filter({ hasText: "Kesit a² = 4 cm². Hacim a³ = 8 cm³." })).toBeVisible();
    const slider = figure.getByRole("slider", { name: /Temel uzunluk/ });
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(figure.getByRole("img").getByText("4 cm", { exact: true })).toHaveCount(3);
    await expect(figure.getByRole("listitem").filter({ hasText: "Kesit a² = 16 cm². Hacim a³ = 64 cm³." })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Kesit/hacim 1/a = 0,25 1/cm." })).toBeVisible();

    for (const [index, { name }] of solidMeasures.entries()) {
      if (index) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("listitem").filter({ hasText: new RegExp(`^${name}\\.`) })).toBeVisible();
    }
    await expect(figure.getByRole("img").getByText("h = 8 cm", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Bir silindirin hacmini mililitreyle yaz" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${cylinderSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("h = 4 cm", { exact: true })).toBeVisible();
    await expect(example.getByText(/16π cm³ = 16π mL/)).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("silindir-kesit-hacim.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
