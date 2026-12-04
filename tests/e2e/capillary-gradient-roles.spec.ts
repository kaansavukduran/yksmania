import { expect, test } from "@playwright/test";
import { capillaryGradientTitle } from "../../src/learning/capillaryGradientEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves from positive through zero to negative capillary pressure offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=dolasim-damarlar-starling"],
    [".cheat-section", "cheatsheets?topic=detail-312"],
  ]) {
    const scope = `${surface} figure[data-section-figure="${capillaryGradientTitle}"]`;
    const graph = page.locator(scope);
    const slider = graph.getByRole("slider", { name: "Kılcal boyunca konum" });
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(graph).toContainText("40 − 25 = +15 mmHg");
    await expect(
      graph.getByRole("img").getByText("Dokuya doğru", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });

    for (let position = 0; position < 60; position += 5)
      await slider.press("ArrowRight");
    await expect(slider).toHaveValue("60");
    await expect(graph).toContainText("25 − 25 = 0 mmHg");
    await expect(
      graph.getByRole("img").getByText("Eşit basınç etkisi", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });

    await slider.press("End");
    await expect(slider).toHaveValue("100");
    await expect(graph).toContainText("15 − 25 = −10 mmHg");
    await expect(
      graph.getByRole("img").getByText("Damar içine doğru", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        graph.getByRole("img"),
        info.outputPath("starling-egimi-320.png"),
      );
  }
  expect(learning(await storage(page))).toEqual(before);
});
