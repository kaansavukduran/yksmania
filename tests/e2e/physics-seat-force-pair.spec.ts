import { expect, test } from "@playwright/test";
import { seatForcePairSolutionTitle, seatForcePairTitle } from "../../src/learning/mebiSeatForcePair";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes targets of a contact force pair in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${seatForcePairTitle}"]`;
    const figure = page.locator(scope);
    const arrows = figure.getByRole("img").locator("g:has(> polyline.sf-head) > line");
    await expect(arrows).toHaveCount(2);
    const lengths = await arrows.evaluateAll(lines => lines.map(element => {
      const line = element as SVGLineElement;
      return line.x2.baseVal.value - line.x1.baseVal.value;
    }));
    expect(lengths[0]).toBeLessThan(0);
    expect(lengths[1]).toBeGreaterThan(0);
    expect(Math.abs(lengths[0] + lengths[1])).toBeLessThanOrEqual(.21);
    const slider = figure.getByRole("slider", { name: /İtme kuvveti/ });
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "A’nın avucuna 16 N sola. B’nin avucuna 16 N sağa." })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "Bu temas kuvveti çifti sıfır." })).toBeVisible();
    await expect(arrows).toHaveCount(0);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Tekerlekli sandalyedeki B, A’nın elini iterse" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${seatForcePairSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "A’nın avucuna 12 N sola. B’nin avucuna 12 N sağa." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("avuc-kuvvetleri.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
