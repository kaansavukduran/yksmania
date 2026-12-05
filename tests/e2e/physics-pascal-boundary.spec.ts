import { expect, test } from "@playwright/test";
import { pascalBoundaryExampleTitle, pascalBoundaryTitle, pascalVehicleFigureTitle } from "../../src/learning/mebiPascalBoundary";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Pascal ilkesi dört yüzeye aynı artışı ekler ve araba altında iki ölçümün farkını korur", async ({ page, context }, info) => {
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
    const scope = `${surface} > figure[data-section-figure="${pascalBoundaryTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByText("K, L, M ve N’nin her birine 50 kPa eklenir.", { exact: true })).toBeVisible();
    for (const point of ["K", "L", "M", "N"]) {
      await expect(figure.getByRole("img").getByText(`${point} +50 kPa`, { exact: true })).toBeVisible();
    }
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText("K: 0,4 m, 4 + 50 = 54 kPa.", { exact: true })).toBeVisible();
    await expect(figure.getByText("L: 0,6 m, 6 + 50 = 56 kPa.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("araba-pistonu.png"));
    const slider = figure.getByRole("slider", { name: "Pistona dik kuvvet", exact: true });
    await slider.press("Home");
    await expect(figure.getByText("K: 0,4 m, 4 + 0 = 4 kPa.", { exact: true })).toBeVisible();
    await expect(figure.getByText("L: 0,6 m, 6 + 0 = 6 kPa.", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByText("ΔP = 75 kPa. Ölçümler arasındaki fark 2 kPa.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: pascalBoundaryExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${pascalVehicleFigureTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
    await expect(solution.getByText("L: 0,6 m, 6 + 50 = 56 kPa.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
