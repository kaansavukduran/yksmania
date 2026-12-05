import { expect, test } from "@playwright/test";
import { cornerReflectorExample, cornerReflectorSolutionTitle, cornerReflectorTitle } from "../../src/learning/mebiCornerReflector";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces three reflections in the lesson, cheat sheet and worked solution offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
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
    const scope = `${surface} figure[data-section-figure="${cornerReflectorTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(readout.filter({ hasText: "54,7°" })).toBeVisible();
    await expect(readout.filter({ hasText: "1. X yüzü: (+, −, −)." })).toBeVisible();
    await expect(readout.filter({ hasText: "Çıkış ışını" })).toHaveCount(0);
    await next.press("Enter");
    await expect(readout.filter({ hasText: "2. Y yüzü: (+, +, −)." })).toBeVisible();
    await next.press("Enter");
    await expect(readout.filter({ hasText: "3. Z yüzü: (+, +, +)." })).toBeVisible();
    await expect(readout.filter({ hasText: "Çıkış ışını girişe paralel ve ters yönlüdür." })).toBeVisible();
    const geometryAtStart = await drawing.innerHTML();
    await figure.getByRole("slider").press("End");
    await expect.poll(() => drawing.innerHTML()).not.toEqual(geometryAtStart);
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("reflektor-uc-yansima.png"));

    const example = page.locator(".worked-example").filter({ hasText: cornerReflectorExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${cornerReflectorSolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Çıkış ışını girişe paralel ve ters yönlüdür." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
