import { expect, test } from "@playwright/test";
import { hydraulicBrakeExampleTitle, hydraulicBrakeTitle, hydraulicSyringeTitle } from "../../src/learning/mebiHydraulicApplications";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("açık şırıngada hacim ve kapalı disk frende balata kuvveti çevrimdışı okunur", async ({ page, context }, info) => {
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
    const syringeScope = `${surface} > figure[data-section-figure="${hydraulicSyringeTitle}"]`;
    const syringe = page.locator(syringeScope);
    await expect(syringe.getByText("Haznede 4 mL kaldı. Toplam 8 mL.", { exact: true })).toBeVisible();
    await syringe.getByRole("slider", { name: "Pistonun ilerlemesi", exact: true }).press("End");
    await expect(syringe.getByText("Alan 2 cm² × ilerleme 3 cm = 6 mL çıkan sıvı.", { exact: true })).toBeVisible();
    await expect(syringe.getByText("Haznede 2 mL kaldı. Toplam 8 mL.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: syringeScope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const brakeScope = `${surface} > figure[data-section-figure="${hydraulicBrakeTitle}"]`;
    const brake = page.locator(brakeScope);
    await expect(brake.getByText("Ana piston 4 cm². Sıvı hattında 500 kPa ek basınç.", { exact: true })).toBeVisible();
    await expect(brake.getByText("Her çıkış pistonu 25 cm². Her balata diske dik 1.250 N uygular.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, syringe.getByRole("img"), info.outputPath("acik-siringa.png"));
      await captureStudyDiagram(page, brake.getByRole("img"), info.outputPath("disk-fren.png"));
    }
    const control = brake.getByRole("slider", { name: "Ana pistona uygulanan kuvvet", exact: true });
    await control.press("Home");
    await expect(brake.getByText("Her çıkış pistonu 25 cm². Her balata diske dik 0 N uygular.", { exact: true })).toBeVisible();
    await control.press("End");
    await expect(brake.getByText("Her çıkış pistonu 25 cm². Her balata diske dik 2.500 N uygular.", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope: brakeScope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: hydraulicBrakeExampleTitle });
    const solution = example.locator(`figure[data-section-figure="${hydraulicBrakeTitle}"]`);
    await example.locator(":scope > summary").press("Enter");
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
