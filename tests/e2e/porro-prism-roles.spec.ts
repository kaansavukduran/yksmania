import { expect, test } from "@playwright/test";
import { porroPrismExample, porroPrismSolutionTitle, porroPrismTitle } from "../../src/learning/mebiPorroPrisms";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows both perpendicular Porro prisms in the lesson and quick sheet offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=prizmalar-renkler"],
    [".cheat-section", "cheatsheets?topic=detail-137"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${porroPrismTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    const secondPrism = readout.filter({ hasText: "İkinci prizma: 2 tam yansıma." });
    await expect(readout.filter({ hasText: "İlk prizma: 2 tam yansıma." })).toBeVisible();
    await expect(secondPrism).not.toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(secondPrism).toBeVisible();
    const routeAtDefault = await drawing.innerHTML();
    const slider = figure.getByRole("slider", { name: "İlk prizma ekseninden giriş uzaklığı" });
    await slider.press("End");
    await expect(slider).toHaveValue("2.5");
    await expect(readout.filter({ hasText: /Çıkış \(x; y\): \(2,5; 1,1\)/ })).toBeVisible();
    expect(await drawing.innerHTML()).not.toBe(routeAtDefault);
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("porro-dort-yansima.png"));

    const example = page.locator(".worked-example").filter({ hasText: porroPrismExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${porroPrismSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "İkinci prizma: 2 tam yansıma." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
