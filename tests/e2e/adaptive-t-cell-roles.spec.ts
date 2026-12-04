import { expect, test } from "@playwright/test";
import { adaptiveTCellTitle } from "../../src/learning/innateDefenseEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares T cell signals and target contact in both offline readers", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${adaptiveTCellTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const back = figure.getByRole("button", { name: "Geri", exact: true });
    await expect(diagram.getByText("Düzenleyici sinyal", { exact: true })).toBeVisible();
    await expect(figure.getByText(/diğer bağışıklık hücrelerinin yanıtını/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(diagram.getByText("Sunulan parça ve temas", { exact: true })).toBeVisible();
    await expect(figure.getByText(/programlı hücre ölümüne/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    await expect(next).toBeDisabled();
    if (surface === ".guide-section")
      await captureStudyDiagram(page, diagram, info.outputPath("hedef-temasi-320.png"));
    await back.press("Enter");
    await expect(diagram.getByText("Yardımcı T", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
