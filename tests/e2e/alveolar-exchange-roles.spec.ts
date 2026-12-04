import { expect, test } from "@playwright/test";
import { alveolarBarrierTitle, alveolarCellsTitle, alveolarZoomTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows branching and selects the direction of each gas offline", async ({ page, context }, info) => {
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
    const zoomScope = `${surface} figure[data-section-figure="${alveolarZoomTitle}"]`;
    const zoom = page.locator(zoomScope);
    const forward = zoom.getByRole("button", { name: "İleri", exact: true });
    for (const [index, label] of ["sağ: 3 lob", "daha ince bronşiyoller", "alveoller"].entries()) {
      if (index > 0) await forward.press("Enter");
      await expect(zoom.getByRole("img").getByText(label, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope: zoomScope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    const cells = page.locator(`${surface} figure[data-section-figure="${alveolarCellsTitle}"]`);
    await cells.getByRole("button", { name: "Tip II", exact: true }).first().press("Enter");
    await expect(cells.getByText(/Sürfaktan salgılar ve epitel onarımına/).first()).toBeVisible();
    const gasScope = `${surface} figure[data-section-figure="${alveolarBarrierTitle}"]`;
    const gas = page.locator(gasScope);
    const diagram = gas.getByRole("img");
    const next = gas.getByRole("button", { name: "İleri", exact: true });
    await expect(diagram.getByText("O₂", { exact: true })).toBeVisible();
    await expect(diagram.getByText("CO₂", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: gasScope, figuresOnly: true })).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(diagram.getByText("O₂", { exact: true })).toBeVisible();
    await expect(diagram.getByText("CO₂", { exact: true })).toHaveCount(0);
    await expect(gas.getByText(/Oksijen ince sınırı geçip kana ulaşır/)).toBeVisible();
    await next.press("Enter");
    await expect(diagram.getByText("O₂", { exact: true })).toHaveCount(0);
    await expect(diagram.getByText("CO₂", { exact: true })).toBeVisible();
    await expect(gas.getByText(/Karbondioksit alveole doğru yayılır/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: gasScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("co2-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
