import { expect, test } from "@playwright/test";
import { accommodationTitle, eyeAnatomyTitle, retinalLayersTitle } from "../../src/learning/eyeAccommodationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the eye coats, accommodation and retinal routes offline", async ({ page, context }, info) => {
  test.setTimeout(85_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=duyu-organlari-goz"],
    [".cheat-section", "cheatsheets?topic=detail-300"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const anatomy = page.locator(selector(eyeAnatomyTitle));
    await anatomy.getByRole("img").getByText("Kör nokta", { exact: true }).click();
    await expect(anatomy).toContainText("fotoreseptör yoktur");
    await anatomy.getByRole("button", { name: "Sarı benek", exact: true }).press("Enter");
    await expect(anatomy).toContainText("fovea koniden zengindir");
    await anatomy.getByRole("button", { name: "Retina damarları", exact: true }).press("Enter");
    await expect(anatomy).toContainText("optik sinir içinden optik diske gelir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(eyeAnatomyTitle), figuresOnly: true })).toMatchObject({ issues: [] });

    const accommodation = page.locator(selector(accommodationTitle));
    const lens = accommodation.getByRole("img");
    await expect(accommodation).toContainText("kirpiksi kas gevşer, asıcı bağ gerilir");
    const distantDrawing = await lens.innerHTML();
    await accommodation.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(accommodation).toContainText("kirpiksi kas kasılır, asıcı bağ gevşer");
    expect(await lens.innerHTML()).not.toBe(distantDrawing);
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(accommodationTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, lens, info.outputPath("yakin-bakis-320.png"));

    const retina = page.locator(selector(retinalLayersTitle));
    await expect(retina.getByRole("img")).toContainText("Gözün içinden ışık");
    await expect(retina.getByRole("img")).toContainText("Çubuk");
    await expect(retina.getByRole("img")).toContainText("Koni");
    await retina.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(retina.getByRole("img")).toContainText("Optik sinire bilgi");
    await expect(retina).toContainText("bipolar hücrelere ve ardından gangliyon hücrelerine");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(retinalLayersTitle), figuresOnly: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
