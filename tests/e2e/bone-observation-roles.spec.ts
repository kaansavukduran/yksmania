import { expect, test } from "@playwright/test";
import { compactBoneMicrographTitle, trabecularSpaceTitle } from "../../src/learning/boneObservationEvidence";
import { refractionComparisonTitle, sightMechanismTitle } from "../../src/learning/eyeConditionEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares vision and observes bone structure in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, eyeRoute, boneRoute] of [
    [".guide-section", "lesson?id=duyu-organlari-goz", "lesson?id=destek-hareket-kemik"],
    [".cheat-section", "cheatsheets?topic=detail-300", "cheatsheets?topic=detail-302"],
  ]) {
    const section = (title: string) => page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    await page.goto(`./#/${eyeRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const refraction = section(refractionComparisonTitle).getByRole("table");
    await expect(refraction.getByRole("columnheader", { name: "Odak", exact: true })).toBeVisible();
    await expect(refraction.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Miyopi", exact: true }) })).toContainText("retinanın önünde");
    await expect(section(sightMechanismTitle).getByRole("row").filter({ hasText: "Glokom" })).toContainText("Optik sinir");

    await page.goto(`./#/${boneRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const bone = page.locator(selector("Uzun kemiği baştan gövdeye izle"));
    await expect(bone.getByRole("img").getByText("epifiz plağı", { exact: true })).toHaveCount(0);
    await bone.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(bone.getByRole("img").getByText("epifiz plağı", { exact: true })).toBeVisible();
    await expect(bone).toContainText("boyuna uzamasına katkı verir");
    await expect(page.locator(selector("Sık kemik: osteonun içindeki yollar")).getByRole("img")).toContainText("Volkmann kanalı");
    const trabecular = page.locator(selector(trabecularSpaceTitle));
    await expect(trabecular.getByRole("img")).toContainText("Trabekül");
    await trabecular.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(trabecular.getByRole("img")).toContainText("İlik aralığı");
    await expect(trabecular).toContainText("Damar, kirişler arasındaki ilik bölgesindedir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(trabecularSpaceTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, trabecular.getByRole("img"), info.outputPath("trabekul-320.png"));

    const micrograph = section(compactBoneMicrographTitle);
    await expect(micrograph).toContainText("Havers kanalı");
    await expect(micrograph.getByRole("link", { name: "CC BY-SA 4.0", exact: true })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0/");
    const zoom = micrograph.getByRole("button", { name: `${compactBoneMicrographTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => zoom.getByRole("img").evaluate((image: HTMLImageElement) => [image.naturalWidth, image.naturalHeight])).toEqual([2048, 1536]);
    await zoom.press("Enter");
    await expect(page.getByRole("dialog", { name: compactBoneMicrographTitle, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(zoom).toBeFocused();
  }
  expect(learning(await storage(page))).toEqual(before);
});
