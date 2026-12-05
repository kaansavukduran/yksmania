import { expect, test } from "@playwright/test";
import { equalShadowExampleTitle, equalShadowTitle } from "../../src/learning/mebiShadowObservers";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("eş boyutlu disklerde tam gölge değişmez, yarı gölgenin dışı genişler", async ({ context, page }, info) => {
  test.setTimeout(95_000);
  await page.setViewportSize({ width: 320, height: 850 });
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
    const scope = `${surface} > figure[data-section-figure="${equalShadowTitle}"]`;
    const graph = page.locator(scope);
    const diagram = graph.getByRole("img");
    const distance = graph.getByRole("slider", { name: "Disk–perde uzaklığı", exact: true });
    await expect(graph.getByText(/Tam gölgenin yarıçapı 2 m.*dış yarıçapı 4 m/)).toBeVisible();
    await distance.press("End");
    await expect(graph.getByText(/Tam gölgenin yarıçapı 2 m.*dış yarıçapı 7 m/)).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("es-boyutlu-kaynak.png"));

    const example = page.locator(".worked-example").filter({ hasText: equalShadowExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solutionFigure = example.locator(`figure[data-section-figure="${equalShadowTitle}"]`).getByRole("img");
    await expect(solutionFigure).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solutionFigure).toBeVisible();
    await expect(example).toContainText("7 m");
  }

  expect(learning(await storage(page))).toEqual(before);
});
