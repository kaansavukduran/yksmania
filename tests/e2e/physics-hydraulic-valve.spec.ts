import { expect, test } from "@playwright/test";
import { hydraulicValveTitle } from "../../src/learning/mebiHydraulicValve";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("su cenderesinde musluk ve sol kuvvet ilk akışı ve son dengeyi çevrimdışı değiştirir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=basinc"],
    [".cheat-section", "cheatsheets?topic=detail-125"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} > figure[data-section-figure="${hydraulicValveTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: "Küçük pistona uygulanan kuvvet", exact: true });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText("M kapalı. Kollar arasında su geçişi yok.", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(figure.getByText("Sol taban 28 kPa. Sağ taban 23 kPa.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByRole("img").getByText("M açık", { exact: true })).toBeVisible();
    await expect(figure.getByText("İlk anda su sağa akar.", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(figure.getByText("İlk anda su sola akar.", { exact: true })).toBeVisible();
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(figure.getByText("Başlangıç basınçları eşit. Musluk açılınca akış başlamaz.", { exact: true })).toBeVisible();
    await slider.press("End");
    await next.press("Enter");
    await expect(figure.getByText("Sol taban 23,56 kPa. Sağ taban 23,56 kPa.", { exact: true })).toBeVisible();
    await expect(figure.getByText("Sol piston 0,36 m. Sağ piston 0,86 m.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("muslukla-son-denge.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
