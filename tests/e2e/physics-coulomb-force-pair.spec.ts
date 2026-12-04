import { expect, test } from "@playwright/test";
import { chargedPairExampleTitle, chargedPairTitle } from "../../src/learning/chargedPairForces";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Coulomb kuvvetleri ayrı cisimlerde eşit büyüklükte ve zıt yönlüdür", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${chargedPairTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Merkezler arası uzaklık", exact: true });
    const arrows = () => graphic.locator("g:has(> polyline.sf-head) > line").evaluateAll(lines =>
      lines.map(element => {
        const line = element as SVGLineElement;
        return line.x2.baseVal.value - line.x1.baseVal.value;
      }),
    );
    await expect(slider).toHaveValue("20");
    const repel = await arrows();
    expect(repel.map(Math.sign)).toEqual([-1, 1]);
    expect(repel[0] + repel[1]).toBeCloseTo(0, 0);
    await figure.getByRole("button", { name: "İkisi negatif", exact: true }).press("Enter");
    await expect(graphic.getByText("−2 μC", { exact: true })).toBeVisible();
    expect((await arrows()).map(Math.sign)).toEqual([-1, 1]);
    await figure.getByRole("button", { name: "Zıt işaretli", exact: true }).press("Enter");
    const attract = await arrows();
    expect(attract.map(Math.sign)).toEqual([1, -1]);
    await expect(figure.getByRole("listitem").filter({ hasText: "K üzerindeki kuvvet 0,45 N sağa. L üzerindeki kuvvet 0,45 N sola." })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "K üzerindeki kuvvet 0,1125 N sağa. L üzerindeki kuvvet 0,1125 N sola." })).toBeVisible();
    expect(Math.abs((await arrows())[0])).toBeLessThan(Math.abs(attract[0]));
    const bounds = await graphic.locator("g:has(> polyline.sf-head) > line").evaluateAll(lines =>
      lines.map(element => element.getBoundingClientRect().width),
    );
    expect(bounds).toHaveLength(2);
    for (const width of bounds) expect(width).toBeGreaterThan(10);
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: chargedPairExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${chargedPairExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "K üzerindeki kuvvet 0,1125 N sağa. L üzerindeki kuvvet 0,1125 N sola." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("coulomb-kuvvet-cifti.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
