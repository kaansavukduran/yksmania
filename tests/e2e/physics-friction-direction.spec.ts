import { expect, test } from "@playwright/test";
import { frictionDirectionSolutionTitle, frictionDirectionTitle } from "../../src/learning/mebiFrictionDirection";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("keeps motion rightward while the contact-friction direction changes in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${frictionDirectionTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    for (const [index, direction] of ["sağa", "sola", "sağa", "sola"].entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(graphic.getByText("Hareket sağa", { exact: true })).toBeVisible();
      await expect(graphic.getByText(`Sürtünme ${direction}`, { exact: true })).toBeVisible();
      const arrows = await graphic.locator("g:has(> polyline.sf-head) > line").evaluateAll(lines =>
        lines.map(element => {
          const line = element as SVGLineElement;
          return Math.sign(line.x2.baseVal.value - line.x1.baseVal.value);
        }),
      );
      expect(arrows).toEqual([1, direction === "sağa" ? 1 : -1]);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Fren yaparken araç hâlâ sağa gidiyor" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${frictionDirectionSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Yerin uyguladığı statik sürtünme sola" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("frenli-tekerlek.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
