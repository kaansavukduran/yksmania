import { expect, test } from "@playwright/test";
import { signedAccelerationGraphTitle, signedAccelerationSolutionTitle, signedAccelerationTitle } from "../../src/learning/mebiSignedAcceleration";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads signed acceleration and its area in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=dogrusal-hareket"],
    [".cheat-section", "cheatsheets?topic=detail-116"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const path = page.locator(`${surface} figure[data-section-figure="${signedAccelerationTitle}"]`);
    await expect(path.getByRole("img").getByText("v = 2 m/s", { exact: true })).toBeVisible();
    await path.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(path.getByRole("img").getByText("v = −2 m/s", { exact: true })).toBeVisible();
    await path.getByRole("slider", { name: /Zaman/ }).press("End");
    await expect(path.getByRole("listitem").filter({ hasText: "3 s. Konum −9 m. Hız −6 m/s." })).toBeVisible();

    const scope = `${surface} figure[data-section-figure="${signedAccelerationGraphTitle}"]`;
    const graph = page.locator(scope);
    for (let index = 0; index < 3; index++) {
      await graph.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await graph.getByRole("slider", { name: /Zaman/ }).press("End");
    await expect(graph.getByRole("img").getByText("Hız (m/s)", { exact: true })).toBeVisible();
    const axisLabel = graph.getByRole("img").getByText("İvme (m/s²)", { exact: true });
    await expect(axisLabel).toBeVisible();
    const fontSizeOnScreen = await axisLabel.evaluate(label => {
      const matrix = (label as SVGTextElement).getScreenCTM()!;
      return parseFloat(getComputedStyle(label).fontSize) * Math.hypot(matrix.a, matrix.b);
    });
    expect(fontSizeOnScreen).toBeGreaterThanOrEqual(10);
    await expect(graph.getByRole("listitem").filter({ hasText: "İvme 2 m/s². Başlangıçtan hız değişimi 6 m/s." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Negatif yöne giderken ivme nasıl pozitif olur?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${signedAccelerationSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "3 s. Konum −9 m. Hız 0 m/s." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("negatif-yone-yavaslama.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
