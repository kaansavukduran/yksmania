import { expect, test } from "@playwright/test";
import { polarizedDielectricExampleTitle, polarizedDielectricTitle } from "../../src/learning/polarizedDielectric";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("aynı nötr kutup çiftinin net çekimi uzaklıkla azalır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    const scope = `${surface} figure[data-section-figure="${polarizedDielectricTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Yakın ucun uzaklığı/ });
    const arrows = () => graphic.locator("g:has(> polyline.sf-head) > line").evaluateAll(lines =>
      lines.map(element => {
        const line = element as SVGLineElement;
        return line.x2.baseVal.value - line.x1.baseVal.value;
      }),
    );
    await expect(figure.getByRole("listitem").filter({ hasText: "Net kuvvet tarağa doğru 0,0625 mN" })).toBeVisible();
    const first = await arrows();
    expect(first.map(Math.sign)).toEqual([-1, 1, -1]);
    expect(-first[0]).toBeGreaterThan(first[1]);
    expect(first[0] + first[1]).toBeCloseTo(first[2], 0);
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "Yakın uç 8 cm. Uzak uç 10 cm. Kâğıt çiftinin toplam yükü 0." })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Net kuvvet tarağa doğru 0,0101 mN" })).toBeVisible();
    const farther = await arrows();
    expect(farther.map(Math.sign)).toEqual([-1, 1, -1]);
    expect(Math.abs(farther[2])).toBeLessThan(Math.abs(first[2]));
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);

    const example = page.locator(".worked-example").filter({ hasText: polarizedDielectricExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${polarizedDielectricExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Net kuvvet tarağa doğru 0,0625 mN" })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("kutuplanma.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
