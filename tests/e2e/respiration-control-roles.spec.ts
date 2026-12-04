import { expect, test } from "@playwright/test";
import { hindbrainProfileTitle } from "../../src/learning/hindbrainSpinalEvidence";
import { respirationControlTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("locates the respiratory centers and follows carbon dioxide feedback offline", async ({ page, context }, info) => {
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
    const anatomy = page.locator(`${surface} figure[data-section-figure="${hindbrainProfileTitle}"]`);
    await anatomy.getByRole("button", { name: "Pons", exact: true }).first().press("Enter");
    await expect(anatomy.getByText(/solunum ritmini düzenleyen ağlara/).first()).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${respirationControlTitle}"]`;
    const model = page.locator(scope);
    const diagram = model.getByRole("img");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    for (const [index, text] of [
      /beyin omurilik sıvısına geçer/,
      /Omurilik soğanı ve pons solunum düzenine katılır/,
      /motor sinyaller solunum kaslarına ulaşır/,
      /değişimin yönüne ters etki eder/,
    ].entries()) {
      if (index > 0) await next.press("Enter");
      await expect(model.getByText(text)).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(next).toBeDisabled();
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("co2-geribildirim-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
