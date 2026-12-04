import { expect, test } from "@playwright/test";
import { tsunamiArrivalTitle, tsunamiDrawdownTitle, tsunamiExample, tsunamiStages, tsunamiTitle } from "../../src/learning/mebiTsunami";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes two ways a tsunami can arrive in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=ses-deprem-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-130"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${tsunamiTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const headings = ["Taban yükselir", "Dalgalar yayılır", "Su çekilebilir", "Su yükselebilir"];
    for (const [index, stage] of tsunamiStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      await expect(diagram.getByText(headings[index], { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
      if (surface === ".guide-section" && index >= 2) {
        await captureStudyDiagram(page, diagram, info.outputPath(`tsunami-ilk-varis-${index}-320.png`));
      }
      if (index < 3) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: tsunamiExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      for (const [title, label] of [[tsunamiDrawdownTitle, "Su çekilebilir"], [tsunamiArrivalTitle, "Su yükselebilir"]]) {
        const stepDiagram = solution.locator(`figure[data-section-figure="${title}"]`).getByRole("img");
        await expect(stepDiagram.getByText(label, { exact: true })).toBeVisible();
      }
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
