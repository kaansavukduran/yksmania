import { expect, test } from "@playwright/test";
import { densityGraphSolutionTitle, densityGraphsTitle, equalMassDensityTitle } from "../../src/learning/mebiDensityGraphs";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the same samples on three density graphs and two equal-mass balances", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=madde-ozkutle"],
    [".cheat-section", "cheatsheets?topic=detail-115"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const balanceScope = `${surface} figure[data-section-figure="${equalMassDensityTitle}"]`;
    const balance = page.locator(balanceScope);
    await expect(balance.getByRole("img").getByText("89,6 g", { exact: true })).toHaveCount(2);
    await expect(balance.getByRole("img").getByText("Bakır · 10 cm³", { exact: true })).toBeVisible();
    await expect(balance.getByRole("img").getByText("Tahta · 112 cm³", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: balanceScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const graphScope = `${surface} figure[data-section-figure="${densityGraphsTitle}"]`;
    const graph = page.locator(graphScope);
    await expect(graph.getByRole("img").getByText("Kütle (g)", { exact: true })).toBeVisible();
    await graph.getByRole("slider", { name: /Özkütle/ }).press("ArrowRight");
    await expect(graph.getByRole("listitem").filter({ hasText: "Özkütle (eğim) 2,5 g/cm³." })).toBeVisible();
    await expect(graph.getByRole("listitem").filter({ hasText: "30 cm³ için 75 g" })).toBeVisible();
    await graph.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graph.getByRole("img").getByText("Hacim (cm³)", { exact: true })).toBeVisible();
    await expect(graph.getByRole("listitem").filter({ hasText: "Özkütle 2,5 g/cm³ düzeyinde sabit." })).toBeVisible();
    await graph.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graph.getByRole("img").getByText("Kütle (g)", { exact: true })).toBeVisible();
    await expect(graph.getByRole("listitem").filter({ hasText: "Grafiğin eğimi sıfırdır." })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: graphScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Bir grafikten ρ değerini bul" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${densityGraphSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    await expect(example.getByText(/m = 2 × 40 = 80 g/)).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, balance.getByRole("img"), info.outputPath("bakir-tahta.png"));
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("egim-ucgeni.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
