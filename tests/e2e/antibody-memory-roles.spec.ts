import { expect, test } from "@playwright/test";
import { memoryTitle } from "../../src/learning/innateDefenseEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares a repeat antigen and a new antigen in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=bagisiklik-sistemi"],
    [".cheat-section", "cheatsheets?topic=detail-315"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${memoryTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(svg.getByText("Birincil A yanıtı", { exact: true })).toBeVisible();
    await expect(svg.getByText("İkincil A yanıtı", { exact: true })).toBeVisible();
    await expect(figure.getByText(/daha hızlı ve yüksek/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(page, svg, info.outputPath("yeniden-a-320.png"));
    await next.press("Enter");
    await expect(svg.getByText("Birincil A yanıtı", { exact: true })).toBeVisible();
    await expect(svg.getByText("Birincil B yanıtı", { exact: true })).toBeVisible();
    await expect(svg.getByText("İkincil A yanıtı", { exact: true })).toHaveCount(0);
    await expect(figure.getByText(/ilk karşılaşmadan kalan A antikoru azalır/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(page, svg, info.outputPath("ilk-b-320.png"));
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("İkincil A yanıtı", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
