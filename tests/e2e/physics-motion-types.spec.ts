import { expect, test } from "@playwright/test";
import { motionTypesSolutionTitle, motionTypesTitle } from "../../src/learning/mebiMotionTypes";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the three motion types and their fixed points in the offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${motionTypesTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /Zaman/ });
    await expect(figure.getByRole("img").getByText("x − x₀ = 0,4 m", { exact: true })).toBeVisible();
    await slider.press("ArrowRight");
    await expect(figure.getByRole("img").getByText("x − x₀ = 0,6 m", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("Açı 33,75°", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Merkez sabit" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await slider.press("ArrowLeft");
    await expect(figure.getByRole("img").getByText("Orta nokta: 1A", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("img").getByText("Orta nokta: 0A", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Merkez sabitken kenar neden hareket eder?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${motionTypesSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Açı 90°", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("donme-dolap-merkez.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
