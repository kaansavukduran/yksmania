import { expect, test } from "@playwright/test";
import { torquePulleyTitle } from "../../src/learning/torquePulleyEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the pulley mechanism and free body diagram offline in both study surfaces", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=tork-denge", ".guide-section"],
    ["cheatsheets?topic=detail-371", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const selector = `${surface} figure[data-section-figure="${torquePulleyTitle}"]`;
    const diagram = page.locator(selector);
    const image = diagram.getByRole("img");
    await expect(diagram).toContainText("1/2 · Makara düzeni");
    expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, image, info.outputPath("makara-duzeni-320.png"));
    await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram).toContainText("2/2 · Çubuğa etkiyen kuvvetler");
    await expect(diagram).toContainText("Her ipte 30 N");
    if (surface === ".guide-section") await captureStudyDiagram(page, image, info.outputPath("cubuk-kuvvetleri-320.png"));
    const weight = diagram.getByRole("slider");
    await weight.press("Home");
    for (const [load, pull] of [[20, "15"], [30, "22,5"], [40, "30"], [50, "37,5"], [60, "45"]] as const) {
      await expect(weight).toHaveValue(String(load));
      await expect(diagram).toContainText(`Her ipte ${pull} N`);
      await expect(diagram).toContainText(`Destek tepkisi ${load} N yukarı`);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues, String(load)).toEqual([]);
      if (load < 60) await weight.press("ArrowRight");
    }
    await diagram.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(diagram).toContainText("1/2 · Makara düzeni");
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${torquePulleyTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
