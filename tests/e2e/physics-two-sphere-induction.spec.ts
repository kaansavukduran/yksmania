import { expect, test } from "@playwright/test";
import { twoSphereInductionExampleTitle, twoSphereInductionTitle } from "../../src/learning/twoSphereInduction";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("two isolated spheres keep or lose separated charges in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${twoSphereInductionTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(graphic.getByText("0 birim", { exact: true })).toHaveCount(2);
    await next.press("Enter");
    await expect(graphic.getByText("Çubuk (−)", { exact: true })).toBeVisible();
    const arrowDirection = () => graphic.locator("g:has(> polyline.sf-head) > line").evaluate(element => {
      const line = element as SVGLineElement;
      return Math.sign(line.x2.baseVal.value - line.x1.baseVal.value);
    });
    expect(await arrowDirection()).toBe(1);
    await figure.getByRole("button", { name: "Pozitif çubuk", exact: true }).press("Enter");
    await expect(graphic.getByText("Çubuk (+)", { exact: true })).toBeVisible();
    expect(await arrowDirection()).toBe(-1);
    await next.press("Enter");
    await expect(graphic.getByText("Çubuk uzaklaştırıldı", { exact: true })).toBeVisible();
    await expect(graphic.getByText("−4 birim", { exact: true })).toBeVisible();
    await expect(graphic.getByText("+4 birim", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "K −4 birim, L +4 birim. İki kürenin toplamı 0." })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, graphic, info.outputPath("iki-kure-ters-yuk.png"));
    }
    await next.press("Enter");
    await expect(graphic.getByText("0 birim", { exact: true })).toHaveCount(2);

    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: twoSphereInductionExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${twoSphereInductionExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("0 birim", { exact: true })).toHaveCount(2);
  }
  expect(learning(await storage(page))).toEqual(before);
});
