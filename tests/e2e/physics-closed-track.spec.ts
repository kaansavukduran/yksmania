import { expect, test } from "@playwright/test";
import { closedTrackSolutionTitle, closedTrackTitle } from "../../src/learning/mebiClosedTrack";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("returns to the start with a full lap and zero displacement offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${closedTrackTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /Tur ilerlemesi/ });
    for (let i = 0; i < 5; i++) await slider.press("ArrowRight");
    await expect(figure.getByRole("listitem").filter({ hasText: "Yer değiştirme büyüklüğü 4 m" })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("img").getByText("Yol: 24,57 m", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Yer değiştirme büyüklüğü 0 m" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Bir tur sonunda neden sıfır yer değiştirme var?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${closedTrackSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Yol: 24,57 m", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("kapali-pist.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
