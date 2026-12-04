import { expect, test } from "@playwright/test";
import { uniformMotionSolutionTitle, uniformMotionTitle } from "../../src/learning/mebiUniformMotion";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("links equal time marks to two graphs and the signed displacement solution", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${uniformMotionTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /Sabit hız/ });
    const image = figure.getByRole("img");
    await expect(image.getByText("8 m", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(image.getByText("−8 m", { exact: true })).toBeVisible();
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(image.getByText("x (m)", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(image.getByText("v (m/s)", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Yer değiştirme −8 m, alınan yol 8 m" })).toBeVisible();
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(figure.getByRole("listitem").filter({ hasText: "Yer değiştirme 0 m, alınan yol 0 m" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: uniformMotionTitle, exact: true }) });
    await expect(section.getByRole("row").filter({ hasText: "+2 ve −2" })).toHaveCount(5);
    const example = page.locator(".worked-example").filter({ hasText: "Hız eksenin altında kalınca yer değiştirme" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${uniformMotionSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Yer değiştirme −8 m, alınan yol 8 m" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("sabit-hiz-alani.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
