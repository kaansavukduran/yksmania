import { expect, test } from "@playwright/test";
import { velocitySecantSolutionTitle, velocitySecantTitle } from "../../src/learning/mebiAverageVelocity";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads a signed secant slope and its solution offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${velocitySecantTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /B zamanı/ });
    await expect(figure.getByRole("listitem").filter({ hasText: "ortalama hız 0,5 m/s" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "ortalama hız −1 m/s" })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "ortalama hız 0,5 m/s" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Konumlar pozitifken ortalama hız negatif olabilir mi?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${velocitySecantSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "ortalama hız −1 m/s" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("konum-zaman-kirisi.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
