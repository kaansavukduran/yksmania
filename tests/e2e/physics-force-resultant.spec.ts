import { expect, test } from "@playwright/test";
import { forceResultantSolutionTitle, forceResultantTitle } from "../../src/learning/mebiForceResultant";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares same-target force arrows and balanced motion in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${forceResultantTitle}"]`;
    const figure = page.locator(scope);
    const netReadout = figure.getByRole("listitem").filter({ hasText: "Bileşke" });
    await expect(netReadout).toContainText("13 N sağa");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(netReadout).toContainText("3 N sağa");
    const slider = figure.getByRole("slider", { name: /İkinci kuvvet/ });
    for (let index = 0; index < 3; index++) await slider.press("ArrowRight");
    await expect(netReadout).toContainText("Bileşke 0 N. İvme 0 m/s².");
    await expect(figure.getByRole("img").locator("line.sf-bold")).toHaveCount(2);
    await slider.press("End");
    await expect(netReadout).toContainText("Bileşke 4 N sola. İvme 2 m/s² sola.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Hareketli kutuda kuvvetler dengelenirse" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${forceResultantSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Net 0 N", { exact: true })).toBeVisible();
    await expect(example).toContainText("Kutu sağa 3 m/s sabit hızla gider.");
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("ayni-cisimde-iki-kuvvet.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
