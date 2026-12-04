import { expect, test } from "@playwright/test";
import { carbonDioxideReturnTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows each form of carbon dioxide to the alveoli offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${carbonDioxideReturnTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    for (const [index, label, description] of [
      [0, "Akciğer atardamarı", /ana toplardamarlarla sağ kalbe/],
      [1, "Soluk verme", /Çözünmüş CO₂ akciğer kılcalından/],
      [2, "Karbaminohemoglobin", /hemoglobinin amino grubundan ayrılıp/],
      [3, "Cl⁻ → plazma", /bikarbonat alyuvara girerken klorür plazmaya çıkar/],
    ] as const) {
      if (index > 0) await next.press("Enter");
      await expect(graph.getByText(label, { exact: true })).toBeVisible();
      await expect(model.getByText(description)).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(next).toBeDisabled();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, graph, info.outputPath("bikarbonat-donusu-320.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
