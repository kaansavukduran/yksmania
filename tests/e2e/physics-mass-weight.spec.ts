import { expect, test } from "@playwright/test";
import { massBalanceTitle, moonWeightTitle } from "../../src/learning/mebiMassWeight";
import { particleStatesTitle } from "../../src/learning/mebiPhysicalStates";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares weight and equal-arm balance on Earth and on the Moon in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${massBalanceTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img").getByText("19,6 N", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("2 kg", { exact: true })).toHaveCount(2);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("3,2 N", { exact: true })).toBeVisible();
    await expect(figure.getByRole("img").getByText("2 kg", { exact: true })).toHaveCount(2);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: massBalanceTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    await expect(table.getByRole("row", { name: /Miligram/ }).getByRole("cell", { name: "0,000001 kg" })).toBeVisible();
    await expect(page.locator(`${surface} figure[data-section-figure="${particleStatesTitle}"]`)).toBeVisible();

    const example = page.locator(".worked-example").filter({ hasText: "Aynı cismi Ay’da tekrar ölç" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${moonWeightTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await expect(example.locator(".cheat-solution")).not.toHaveAttribute("open", "");
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await expect(solution).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("3,2 N", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("ay-terazi-ve-dinamometre.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
