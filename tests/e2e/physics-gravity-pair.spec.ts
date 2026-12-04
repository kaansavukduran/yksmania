import { expect, test } from "@playwright/test";
import { gravityPairSolutionTitle, gravityPairTitle } from "../../src/learning/mebiGravityPair";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads equal inward gravity arrows and the inverse square in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=newton"],
    [".cheat-section", "cheatsheets?topic=detail-117"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${gravityPairTitle}"]`;
    const figure = page.locator(scope);
    const readout = figure.getByRole("listitem").filter({ hasText: "Her cismin çekim kuvveti" });
    const arrows = figure.getByRole("img").locator("g:has(> polyline.sf-head) > line");
    await expect(arrows).toHaveCount(2);
    const arrowLengths = () => arrows.evaluateAll(lines => lines.map(line => {
      const svgLine = line as SVGLineElement;
      return svgLine.x2.baseVal.value - svgLine.x1.baseVal.value;
    }));
    const initial = await arrowLengths();
    expect(initial).toHaveLength(2);
    expect(initial[0]).toBeGreaterThan(0);
    // Each SVG endpoint is stored to one decimal in the viewBox.
    const endpointRounding = 0.21;
    expect(Math.abs(initial[0] + initial[1])).toBeLessThanOrEqual(endpointRounding);
    await expect(readout).toContainText("yüzde 100");
    const slider = figure.getByRole("slider", { name: /Merkezler arası uzaklık/ });
    for (let index = 0; index < 4; index++) await slider.press("ArrowRight");
    await expect(readout).toContainText("yüzde 25");
    const final = await arrowLengths();
    expect(final).toHaveLength(2);
    expect(final[0]).toBeGreaterThan(0);
    expect(Math.abs(final[0] + final[1])).toBeLessThanOrEqual(endpointRounding);
    expect(final[0]).toBeLessThan(initial[0]);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Cisimler birbirinden iki kat uzağa taşınırsa" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${gravityPairSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "yüzde 25" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("cekimin-dortte-biri.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
