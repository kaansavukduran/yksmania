import { expect, test } from "@playwright/test";
import { tasteEpitheliumTitle } from "../../src/learning/epithelialTissueEvidence";
import { olfactoryPlateTitle, skinReceptorDepthTitle } from "../../src/learning/sensePathEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("locates skin receptors and follows the olfactory route in both readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, skinRoute, sensesRoute] of [
    [".guide-section", "lesson?id=duyu-organlari-deri", "lesson?id=duyu-organlari-dil-burun"],
    [".cheat-section", "cheatsheets?topic=detail-298", "cheatsheets?topic=detail-299"],
  ]) {
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    await page.goto(`./#/${skinRoute}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const depth = page.locator(selector(skinReceptorDepthTitle));
    const depthDrawing = depth.getByRole("img");
    await expect(depthDrawing).toContainText("Deri altı");
    await depthDrawing.getByText("Meissner", { exact: true }).click();
    await expect(depth).toContainText("yüzeye yakın dermal papillada");
    await depth.getByRole("button", { name: "Krause", exact: true }).press("Enter");
    await expect(depth).toContainText("bütün deriye genellenemez");
    await depth.getByRole("button", { name: "Pacini", exact: true }).press("Enter");
    await expect(depth).toContainText("Hızlı titreşim ve basınç değişimiyle");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(skinReceptorDepthTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    await page.goto(`./#/${sensesRoute}`);
    const olfactory = page.locator(selector(olfactoryPlateTitle));
    await expect(olfactory.getByRole("img")).toContainText("Bowman bezi");
    const next = olfactory.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(olfactory).toContainText("kalburlu kemikteki küçük deliklerden geçer");
    await next.press("Enter");
    await expect(olfactory).toContainText("oradaki nöronlarla sinaps yapar");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(olfactoryPlateTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, olfactory.getByRole("img"), info.outputPath("koku-sogancigi-320.png"));

    const taste = page.locator(selector(tasteEpitheliumTitle));
    await expect(taste.getByRole("img")).toContainText("Tat açıklığı");
    await taste.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(taste).toContainText("tomurcuğun dokuya bakan dip tarafındadır");
  }
  expect(learning(await storage(page))).toEqual(before);
});
