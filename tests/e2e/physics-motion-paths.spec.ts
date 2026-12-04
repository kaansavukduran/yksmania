import { expect, test } from "@playwright/test";
import { motionPathsSolutionTitle, motionPathsTitle } from "../../src/learning/mebiMotionPaths";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads three routes and one displacement in the offline lesson and cheat sheet", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=dogrusal-hareket"],
    [".cheat-section", "cheatsheets?topic=detail-116"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${motionPathsTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    for (const distance of [7, 9, 11]) {
      await expect(svg.getByText(`Yol: ${distance} m`, { exact: true })).toBeVisible();
      await expect(figure.getByRole("listitem").filter({ hasText: "Büyüklük 5 m" })).toBeVisible();
      const next = figure.getByRole("button", { name: "İleri", exact: true });
      if (distance < 11) await next.press("Enter");
      else await expect(next).toBeDisabled();
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Köşeli yol ile yönlü farkı ayır" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${motionPathsSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Yol: 7 m", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("uc-yol.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
