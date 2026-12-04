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

for (const width of [320, 375, 1280]) {
  test(`position markers stay clear at ${width}px for each speed`, async ({ page, context }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: 900 });
    await prepare(page, true);
    const before = learning(await storage(page));
    await context.setOffline(true);
    await page.goto("./#/lesson?id=dogrusal-hareket");
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `.guide-section figure[data-section-figure="${uniformMotionTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Sabit hız/ });
    await slider.press("Home");
    for (const [index, speed] of [-2, -1, 0, 1, 2].entries()) {
      if (index > 0) await slider.press("ArrowRight");
      await expect(slider).toHaveValue(String(speed));
      await expect(graphic.getByText("0 s", { exact: true })).toBeVisible();
      if (speed !== 0) {
        await expect(graphic.getByText("4 s", { exact: true })).toBeVisible();
        const signedPosition = speed < 0 ? `−${-4 * speed}` : String(4 * speed);
        await expect(graphic.getByText(`${signedPosition} m`, { exact: true })).toBeVisible();
      }
      expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).issues, `speed ${speed}`).toEqual([]);
    }
    expect(learning(await storage(page))).toEqual(before);
  });
}
