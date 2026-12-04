import { expect, test } from "@playwright/test";
import { breathingChestTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares breathing in, equal pressure, and quiet breathing out offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=soluk-alisverisi"],
    [".cheat-section", "cheatsheets?topic=detail-317"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${breathingChestTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const geometry = () => svg.locator("path").evaluateAll((paths) => paths.map((path) => path.getAttribute("d")));
    await expect(svg.getByText("Hava içeri", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const intake = await geometry();
    await next.press("Enter");
    await expect(svg.getByText("Akış durur", { exact: true })).toBeVisible();
    await expect(svg.getByText("Göğüs geniş", { exact: true })).toBeVisible();
    await expect(figure.getByText(/basınçları eşitlendiğinde/)).toBeVisible();
    await expect(svg.getByText("Hava içeri", { exact: true })).toHaveCount(0);
    await next.press("Enter");
    await expect(svg.getByText("Hava dışarı", { exact: true })).toBeVisible();
    await expect(svg.getByText("Göğüs daralır", { exact: true })).toBeVisible();
    expect(await geometry()).not.toEqual(intake);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("soluk-verme-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
