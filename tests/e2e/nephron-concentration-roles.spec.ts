import { expect, test } from "@playwright/test";
import { tubularConcentrationTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses volume and quantity to compare nephron concentration offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=nefron-isleyisi"],
    [".cheat-section", "cheatsheets?topic=detail-320"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${tubularConcentrationTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    const scenarios = [
      ["100 mL", "100 birim", /100 ÷ 100 = 1 birim\/mL/],
      ["35 mL", "35 birim", /35 ÷ 35 = 1 birim\/mL/],
      ["23 mL", "35 birim", /35 ÷ 23 = 1,52 birim\/mL/],
      ["23 mL", "20 birim", /20 ÷ 23 = 0,87 birim\/mL/],
    ] as const;
    for (const [index, [volume, solute, formula]] of scenarios.entries()) {
      if (index > 0) await next.press("Enter");
      await expect(graph.getByText(volume, { exact: true })).toBeVisible();
      await expect(graph.getByText(solute, { exact: true })).toBeVisible();
      await expect(model.getByText(formula)).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await model.getByRole("slider", { name: /Başlangıç hacmi/ }).press("ArrowRight");
    await expect(graph.getByText("24,15 mL", { exact: true })).toBeVisible();
    await expect(model.getByText(/21 ÷ 24,15 = 0,87 birim\/mL/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("nefron-derisim-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
