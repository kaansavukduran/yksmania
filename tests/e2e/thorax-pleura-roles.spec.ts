import { expect, test } from "@playwright/test";
import { thoraxPleuraTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("relates the lungs, heart, diaphragm, and both pleural layers offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=solunum-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-316"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${thoraxPleuraTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const shape = () => diagram.locator("path").evaluateAll((paths) => paths.map((path) => path.getAttribute("d")));
    let layers: (string | null)[] = [];
    for (const [index, labels] of [["Sağ akciğer", "Sol akciğer", "Kalp", "Diyafram"], ["Dış yaprak", "İç yaprak", "Sıvı filmi"], ["Göğüs duvarı", "Akciğer"]].entries()) {
      if (index > 0) await next.press("Enter");
      for (const label of labels) await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (index === 1) {
        layers = await shape();
        expect(layers.length).toBeGreaterThanOrEqual(4);
        if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("plevra-yapraklari-320.png"));
      }
    }
    expect(await shape()).not.toEqual(layers);
    await expect(next).toBeDisabled();
  }
  expect(learning(await storage(page))).toEqual(before);
});
