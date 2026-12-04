import { expect, test } from "@playwright/test";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("tilts the light sensor from perpendicular to parallel in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=isik-bilgisi"],
    [".cheat-section", "cheatsheets?topic=detail-131"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="Açıyı yüzeyle değil normalle ölç"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Normal ile açı θ/ });
    await expect(figure.getByText(/cos 60° = 10 lx/)).toBeVisible();
    await slider.press("Home");
    await expect(figure.getByText(/cos 0° = 20 lx/)).toBeVisible();
    await expect(diagram.getByText("İzdüşüm", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByText(/cos 90° = 0 lx/)).toBeVisible();
    await expect(figure.getByText(/yüzeyin aldığı akı sıfır olur/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("isik-paralel-320.png"));
    await slider.press("ArrowLeft");
    await expect(figure.getByText(/cos 85° = 1,74 lx/)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
