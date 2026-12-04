import { expect, test } from "@playwright/test";
import { shadowConeTitle, shadowObserverExample, shadowObserverSolutionTitle, shadowObserverTitle } from "../../src/learning/mebiShadowObservers";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the three screen positions and the three observer views offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=golge-yari-golge"],
    [".cheat-section", "cheatsheets?topic=detail-132"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, labels] of [
      [shadowConeTitle, ["0,5 m", "Tek nokta", "Tam gölge yok"]],
      [shadowObserverTitle, ["Kaynak görünmez", "Kaynağın bir bölümü görünür", "Işıklı halka görünür"]],
    ] as const) {
      const scope = `${surface} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      const diagram = figure.getByRole("img");
      for (const [index, label] of labels.entries()) {
        await expect(diagram.getByText(label, { exact: true })).toBeVisible();
        expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: false })).toMatchObject({ issues: [] });
        if (surface === ".guide-section" && title === shadowObserverTitle && index === 1) {
          await captureStudyDiagram(page, diagram, info.outputPath("l-gozlemcisi-320.png"));
        }
        if (index < 2) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      }
    }

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: shadowObserverExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const diagram = solution.locator(`figure[data-section-figure="${shadowObserverSolutionTitle}"]`).getByRole("img");
      await expect(diagram.getByText("Işıklı halka görünür", { exact: true })).toBeVisible();
      await expect(solution).toContainText("34/9 m");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
