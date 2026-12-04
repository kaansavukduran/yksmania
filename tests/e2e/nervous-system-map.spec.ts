import { expect, test } from "@playwright/test";
import { cortexLobesTitle, meningealLayersTitle, nervousSystemMapTitle } from "../../src/learning/nervousSystemMapEvidence";
import { hindbrainProfileTitle, kneeReflexTitle, spinalSectionTitle } from "../../src/learning/hindbrainSpinalEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes central and peripheral nerves and their visual anatomy offline", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=sinir-sistemi-on-beyin"],
    [".cheat-section", "cheatsheets?topic=detail-287"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${nervousSystemMapTitle}"]`;
    const map = page.locator(scope);
    await expect(map).toContainText("iki ana bölümü");
    const next = map.getByRole("button", { name: "İleri", exact: true });
    for (const finding of ["beyin ile omurilikten oluşur", "merkezden hedefe sinyal taşır", "düz kas, kalp kası ve bezlere ulaşır"]) {
      await next.press("Enter");
      await expect(map).toContainText(finding);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(map.getByRole("button", { name: "Geri", exact: true })).toBeFocused();
    if (surface === ".guide-section") await captureStudyDiagram(page, map.getByRole("img"), info.outputPath("motor-dallar-320.png"));

    const layerScope = `${surface} figure[data-section-figure="${meningealLayersTitle}"]`;
    const layers = page.locator(layerScope);
    await layers.getByRole("button", { name: "BOS", exact: true }).press("Enter");
    await expect(layers).toContainText("Örümceksi zar ile ince zar arasındaki boşlukta");
    await expect(layers).toContainText("Damarın içi ile sıvının bulunduğu boşluk ayrıdır");
    expect(await page.evaluate(svgLayoutAudit, { scope: layerScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, layers.getByRole("img"), info.outputPath("bos-damar-320.png"));
    await layers.getByRole("button", { name: "İnce zar", exact: true }).press("Enter");
    await expect(layers).toContainText("Şekilde oluğun içine kadar kıvrılır");

    const lobes = page.locator(`${surface} figure[data-section-figure="${cortexLobesTitle}"]`);
    await lobes.getByRole("button", { name: "Merkezî oluk", exact: true }).press("Enter");
    await expect(lobes).toContainText("Hemen önü primer motor korteks, hemen arkası primer somatik duyu korteksi");
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("locates the brainstem and follows spinal roots and the reflex offline", async ({ page, context }, info) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, hindbrain, spinal] of [
    [".guide-section", "lesson?id=sinir-sistemi-orta-arka-beyin", "lesson?id=sinir-sistemi-omurilik"],
    [".cheat-section", "cheatsheets?topic=detail-288", "cheatsheets?topic=detail-289"],
  ]) {
    await page.goto(`./#/${hindbrain}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const profileScope = `${surface} figure[data-section-figure="${hindbrainProfileTitle}"]`;
    const profile = page.locator(profileScope);
    await profile.getByRole("button", { name: "Pons", exact: true }).press("Enter");
    await expect(profile).toContainText("Orta beyin ile omurilik soğanı arasındadır");
    await profile.getByRole("button", { name: "Beyincik", exact: true }).press("Enter");
    await expect(profile).toContainText("Beyin sapının arkasındaki yapı");
    expect(await page.evaluate(svgLayoutAudit, { scope: profileScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, profile.getByRole("img"), info.outputPath("arka-beyin-320.png"));

    await page.goto(`./#/${spinal}`);
    const cut = page.locator(`${surface} figure[data-section-figure="${spinalSectionTitle}"]`);
    await cut.getByRole("button", { name: "Arka kök", exact: true }).press("Enter");
    await expect(cut).toContainText("Reseptörden gelen bilgi omuriliğe buradan girer");
    await cut.getByRole("button", { name: "Ön kök", exact: true }).press("Enter");
    await expect(cut).toContainText("Ön boynuzdaki motor nöronların aksonları buradan çıkar");
    const reflex = page.locator(`${surface} figure[data-section-figure="${kneeReflexTitle}"]`);
    await reflex.getByRole("button", { name: "Ana kol", exact: true }).press("Enter");
    await expect(reflex).toContainText("Ana kol · tek sinaps");
    await reflex.getByRole("button", { name: "Yan kol", exact: true }).press("Enter");
    await expect(reflex).toContainText("Duyu lifinin bir dalı baskılayıcı ara nöronla sinaps yapar");
  }
  expect(learning(await storage(page))).toEqual(before);
});
