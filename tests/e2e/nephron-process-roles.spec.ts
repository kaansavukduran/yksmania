import { expect, test } from "@playwright/test";
import { collectingAdhTitle, nephronProcessTitle } from "../../src/learning/urinaryEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows kidney transport directions and ADH effects offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=nefron-isleyisi"],
    [".cheat-section", "cheatsheets?topic=detail-320"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const processScope = `${surface} figure[data-section-figure="${nephronProcessTitle}"]`;
    const process = page.locator(processScope);
    const next = process.getByRole("button", { name: "İleri", exact: true });
    const values = [
      /Örnek miktar 100 mg\/dakika/,
      /Örnek miktar 90 mg\/dakika/,
      /Örnek miktar 20 mg\/dakika/,
      /100 \+ 20 − 90 = 30 mg\/dakika/,
    ];
    for (const [index, quantity] of values.entries()) {
      if (index > 0) await next.press("Enter");
      await expect(process.getByText(quantity)).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope: processScope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(next).toBeDisabled();

    const adhScope = `${surface} figure[data-section-figure="${collectingAdhTitle}"]`;
    const collecting = page.locator(adhScope);
    const graph = collecting.getByRole("img");
    await expect(graph.getByText("Su geçişi daha az", { exact: true })).toBeVisible();
    await collecting.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graph.getByText("Su geçişi artabilir", { exact: true })).toBeVisible();
    await expect(collecting.getByText(/Medulla çevresi daha yoğunsa/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: adhScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, graph, info.outputPath("toplama-kanali-adh-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
