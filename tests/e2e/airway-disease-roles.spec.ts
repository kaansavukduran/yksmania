import { expect, test } from "@playwright/test";
import { airwayDiseaseTitle, emphysemaMicroscopyTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes airway narrowing and alveolar wall loss offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=solunum-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-316"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${airwayDiseaseTitle}"]`;
    const model = page.locator(scope);
    const graph = model.getByRole("img");
    const next = model.getByRole("button", { name: "İleri", exact: true });
    await expect(graph.getByText("Havanın geçtiği açık boşluk", { exact: true })).toBeVisible();
    const lumen = graph.locator("circle").nth(1);
    const normalRadius = Number(await lumen.getAttribute("r"));
    expect(normalRadius).toBeGreaterThan(0);
    await next.press("Enter");
    await expect(graph.getByText("Daha dar hava geçidi", { exact: true })).toBeVisible();
    expect(Number(await lumen.getAttribute("r"))).toBeLessThan(normalRadius);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(graph.getByText("Sağlam bölmeler", { exact: true })).toBeVisible();
    await expect(graph.getByText("Duvar kaybı", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("alveol-duvari-320.png"));

    const tissue = page.locator(surface).filter({ has: page.getByRole("heading", { name: emphysemaMicroscopyTitle, exact: true }) });
    await expect(tissue.getByRole("link", { name: "Mikael Häggström · Amfizem mikrografı" })).toBeVisible();
    await expect(tissue.getByRole("link", { name: "CC0 1.0", exact: true })).toHaveAttribute("href", "https://creativecommons.org/publicdomain/zero/1.0/");
    await expect.poll(() => tissue.getByRole("img").evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight])).toEqual([1104, 1136]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
