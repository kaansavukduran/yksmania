import { expect, test } from "@playwright/test";
import { kidneySectionTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes kidney vessels, collecting ducts, and adrenal gland offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=uriner-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-319"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${kidneySectionTitle}"]`;
    const figure = page.locator(scope);
    const graph = figure.getByRole("img");
    const controls = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    for (const [name, expected] of [
      ["Atardamar", /Aorttan ayrılıp böbreğe kan getirir/],
      ["Toplardamar", /Kanı böbrekten ana toplardamara götürür/],
      ["Toplama kanalları", /piramit uçlarındaki papillalara/],
    ] as const) {
      const select = controls.getByRole("button", { name, exact: true });
      await select.press("Enter");
      await expect(select).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-pick-card").getByText(expected)).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    const adrenal = page.locator(`${surface} figure[data-section-figure="Böbreğin üstünde ama böbrekle aynı organ değil"]`);
    await expect(adrenal.getByRole("img")).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("bobrek-kesiti-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
