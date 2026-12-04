import { expect, test } from "@playwright/test";
import { nebulizerContextTitle, pediatricCareContextTitle, pneumoniaRadiographTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes two respiratory care illustrations from the credited radiograph offline", async ({ page, context }, info) => {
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
    for (const [title, labels] of [
      [nebulizerContextTitle, ["Yüz maskesi", "Cihaz"]],
      [pediatricCareContextTitle, ["Ebeveyn", "Çocuk"]],
    ] as const) {
      const scope = `${surface} figure[data-section-figure="${title}"]`;
      const model = page.locator(scope);
      const chart = model.getByRole("img");
      for (const label of labels) await expect(chart.getByText(label, { exact: true })).toBeVisible();
      await expect(model.locator("figcaption")).toContainText("özgün öğretim çizimi");
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (surface === ".guide-section") await captureStudyDiagram(page, chart, info.outputPath(`${labels[0]}-320.png`));
    }
    await expect(page.getByRole("button", { name: `${pneumoniaRadiographTitle}: görseli büyüt`, exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
