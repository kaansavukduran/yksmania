import { expect, test } from "@playwright/test";
import { threeParallelExampleTitle, threeParallelTitle } from "../../src/learning/threeParallelMeasurements";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("üst paralel kol açılınca diğer voltmetreler 12 V göstermeyi sürdürür", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${threeParallelTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Üst direnç", exact: true });
    await expect(figure).toContainText("Kol akımları alttan üste 1 A, 2 A, 3 A. Ana akım 6 A.");
    await expect(svg.getByText("12 V", { exact: true })).toHaveCount(4);
    await slider.press("End");
    await expect(figure).toContainText("Kol akımları alttan üste 1 A, 2 A, 1 A. Ana akım 4 A.");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(svg.getByText("0 V", { exact: true })).toBeVisible();
    await expect(svg.getByText("12 V", { exact: true })).toHaveCount(3);
    await expect(figure).toContainText("Kol akımları alttan üste 1 A, 2 A, 0 A. Ana akım 3 A.");
    await expect(figure).toContainText("Eşdeğer direnç 4 Ω.");
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("ust-kol-acik.png"));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: threeParallelExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${threeParallelExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution).toContainText("Ana akım 3 A.");
  }
  expect(learning(await storage(page))).toEqual(before);
});
