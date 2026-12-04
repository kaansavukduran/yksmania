import { expect, test } from "@playwright/test";
import { electrostaticShieldExampleTitle, electrostaticShieldTitle } from "../../src/learning/electrostaticShield";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("yüzey yükleri tersine dönerken boşluktaki net alan sıfır kalır", async ({ page, context }, info) => {
  test.setTimeout(95_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=durgun-elektrik"],
    [".cheat-section", "cheatsheets?topic=detail-122"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${electrostaticShieldTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Uygulanan alan", exact: true });
    const arrows = () => graphic.locator("g:has(> polyline.sf-head) > line").evaluateAll(lines =>
      lines.map(element => {
        const line = element as SVGLineElement;
        return line.x2.baseVal.value - line.x1.baseVal.value;
      }),
    );
    await expect(slider).toHaveValue("5");
    await expect(graphic.locator("g:has(> polyline.sf-head) > line")).toHaveCount(2);
    const positive = await arrows();
    expect(positive.map(Math.sign)).toEqual([1, -1]);
    expect(positive[0] + positive[1]).toBeCloseTo(0, 4);
    await expect(graphic.getByText("Net 0 N/C", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Yüzey katkısı −5 N/C", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(graphic.getByText("Dış kaynak −5 N/C", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Yüzey katkısı +5 N/C", { exact: true })).toBeVisible();
    const negative = await arrows();
    expect(negative.map(Math.sign)).toEqual([-1, 1]);
    expect(negative[0] + negative[1]).toBeCloseTo(0, 4);
    await slider.press("ArrowRight");
    await expect(graphic.getByText("Dış kaynak 0 N/C", { exact: true })).toBeVisible();
    expect(await arrows()).toEqual([]);
    await expect(graphic.getByText("Net 0 N/C", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: electrostaticShieldExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${electrostaticShieldExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Net 0 N/C", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("faraday-bosluk.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
