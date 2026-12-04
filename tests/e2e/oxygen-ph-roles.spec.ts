import { expect, test } from "@playwright/test";
import { oxygenPhTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads three oxygen curves at the same pressure offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=solunum-gaz-tasinmasi"],
    [".cheat-section", "cheatsheets?topic=detail-318"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${oxygenPhTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    const pressure = model.getByRole("slider", { name: /Model O₂ basıncı/ });
    const markers = () => graph.locator("circle").evaluateAll((items) => items.map((item) => [item.getAttribute("cx"), item.getAttribute("cy")]));

    await expect(pressure).toHaveValue("35");
    const initial = await markers();
    expect(initial).toHaveLength(3);
    await pressure.press("ArrowLeft");
    await expect(pressure).toHaveValue("34");
    await expect(model.getByText("pH 7,2: %50 doygunluk", { exact: true })).toBeVisible();
    const adjusted = await markers();
    expect(adjusted).not.toEqual(initial);
    expect(new Set(adjusted.map(([x]) => x)).size).toBe(1);
    const [high, middle, low] = adjusted.map(([, y]) => Number(y));
    expect(high).toBeLessThan(middle);
    expect(middle).toBeLessThan(low);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("oksijen-ph-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
