import { expect, test } from "@playwright/test";
import { reservoirAnalogyTitle, reservoirExampleTitle } from "../../src/learning/reservoirPotentialAnalogy";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("vana ve pompa su seviyelerini değiştirir, iki tanktaki su miktarı korunur", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${reservoirAnalogyTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Geçen süre", exact: true });
    await expect(slider).toHaveValue("0");
    await expect(graphic.getByText("X 8", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Y 2", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "Vana kapalı. Su akışı yok." })).toBeVisible();
    await figure.getByRole("button", { name: "Vana açık", exact: true }).press("Enter");
    await expect(graphic.getByText("X 5,02", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Y 4,98", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Fark 0,04 birim." })).toBeVisible();
    await figure.getByRole("button", { name: "Pompalı döngü", exact: true }).press("Enter");
    await expect(graphic.getByText("X 8", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Y 2", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Pompa suyu Y’den X’e getirir." })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: reservoirExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${reservoirExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("X 5,02", { exact: true })).toBeVisible();
    await expect(solution.getByRole("img").getByText("Y 4,98", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("esitlenen-tanklar.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
