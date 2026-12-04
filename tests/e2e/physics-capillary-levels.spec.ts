import { expect, test } from "@playwright/test";
import { capillaryLevelsSolutionTitle, capillaryLevelsTitle } from "../../src/learning/mebiCapillaryLevels";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("keeps rise, level and fall distinct for two capillary widths in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${capillaryLevelsTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img").getByText("θ = 0°", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "0,5 mm yarıçap: h ≈ 28,8 mm, yükselir." })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "1 mm yarıçap: h ≈ 14,4 mm, yükselir." })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("θ = 90°", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "h ≈ 0 mm, dış sıvı düzeyiyle eşit." })).toHaveCount(2);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("θ = 140°", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "alçalır" })).toHaveCount(2);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "İki cam boru aynı haznede ne kadar yükselir?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${capillaryLevelsSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    await expect(example.getByText(/h₁ = 28,8 mm; h₂ = 14,4 mm/)).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("civa-alcalmasi.png"));
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("su-yukselmesi.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
