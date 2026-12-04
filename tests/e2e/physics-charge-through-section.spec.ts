import { expect, test } from "@playwright/test";
import { chargeThroughSectionExampleTitle, chargeThroughSectionTitle } from "../../src/learning/chargeThroughSection";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("zıt taşıyıcı hareketleri aynı akıma katkı yapar ve süre değişince akım korunur", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=elektrik-akimi"],
    [".cheat-section", "cheatsheets?topic=detail-123"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${chargeThroughSectionTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Geçen süre", exact: true });
    const vectors = graphic.locator("g:has(> polyline.sf-head) > line");
    const directions = () => vectors.evaluateAll(lines => lines.map(element => {
      const line = element as SVGLineElement;
      return Math.sign(line.x2.baseVal.value - line.x1.baseVal.value);
    }));
    await expect(slider).toHaveValue("2");
    await expect(vectors).toHaveCount(3);
    expect(await directions()).toEqual([-1, 1, 1]);
    await expect(figure.getByRole("listitem").filter({ hasText: "Sağ yönlü net geçiş 10 μC. Akım 5 μA sağa." })).toBeVisible();
    await figure.getByRole("button", { name: "Metal tel", exact: true }).press("Enter");
    await expect(vectors).toHaveCount(2);
    expect(await directions()).toEqual([-1, 1]);
    await expect(graphic.getByText("Akım sağa · 3 μA", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İyonlu çözelti", exact: true }).press("Enter");
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "Sağ yönlü net geçiş 25 μC. Akım 5 μA sağa." })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: chargeThroughSectionExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${chargeThroughSectionExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("listitem").filter({ hasText: "Sağ yönlü net geçiş 10 μC. Akım 5 μA sağa." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("iki-tasiyici.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
