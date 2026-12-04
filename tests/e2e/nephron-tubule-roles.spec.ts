import { expect, test } from "@playwright/test";
import { nephronTubuleTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares five nephron tubule segments offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${nephronTubuleTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    const controls = model.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    await graph.getByText("Geç distal", { exact: true }).click();
    await expect(controls.getByRole("button", { name: "Geç distal", exact: true })).toHaveAttribute("aria-pressed", "true");
    const highlightedPaths = new Set<string>();
    for (const [name, details] of [
      ["Proksimal tüp", /Mikrovilluslar emilim yüzeyini artırır/],
      ["İnen kol", /Suya geçirgendir/],
      ["Çıkan kol", /su geçirgenliği düşüktür/],
      ["Erken distal", /Tuz geri emilirken/],
      ["Geç distal", /Aldosteron sodyum geri emilimini/],
    ] as const) {
      const select = controls.getByRole("button", { name, exact: true });
      await select.press("Enter");
      await expect(select).toHaveAttribute("aria-pressed", "true");
      await expect(model.locator(".sf-pick-card").getByText(details)).toBeVisible();
      await expect(graph.getByText(name, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      highlightedPaths.add(await graph.locator("path").evaluateAll((paths) =>
        JSON.stringify(paths.map((path) => [path.getAttribute("d"), path.getAttribute("class")]))
      ));
    }
    expect(highlightedPaths.size).toBe(5);
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, graph, info.outputPath("nefron-gec-distal-320.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
