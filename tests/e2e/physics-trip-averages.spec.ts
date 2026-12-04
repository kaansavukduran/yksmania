import { expect, test } from "@playwright/test";
import { tripAveragesSolutionTitle, tripAveragesTitle } from "../../src/learning/mebiTripAverages";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the two averages for a two-leg route offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${tripAveragesTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /A–B süresi/ });
    await expect(figure.getByRole("listitem").filter({ hasText: "sürat 1,4 m/s. Ortalama hızın büyüklüğü 1 m/s" })).toBeVisible();
    await slider.press("Home");
    await expect(figure.getByRole("listitem").filter({ hasText: "sürat 1,75 m/s. Ortalama hızın büyüklüğü 1,25 m/s" })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Yol 7 m. Yer değiştirme büyüklüğü 5 m" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "İki farklı ortalama aynı birimde nasıl ayrılır?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${tripAveragesSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "sürat 1,4 m/s" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("iki-kollu-rota.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
