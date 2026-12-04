import { expect, test } from "@playwright/test";
import { mitochondrionStructureTitle } from "../../src/learning/mitochondrionStructureEvidence";
import { glycolysisCarbonTraceTitle } from "../../src/learning/respirationPathEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces the mitochondrion and the two glycolysis branches in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=solunum-oksijenli-bilanco", ".guide-section"],
    ["cheatsheets?topic=detail-338", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${mitochondrionStructureTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    await expect(diagram).toHaveAccessibleName(/Dış sınır dış zardır.*matrikste halkasal DNA ve ribozomlar/);
    await expect(figure).toContainText("Dış zar mitokondriyi çevreler");
    const advance = figure.getByRole("button", { name: "İleri", exact: true });
    for (const key of [
      "protonlar birikir",
      "Krista iç zarın kıvrımıdır",
      "Matriks iç zarın çevrelediği bölmedir",
      "Mitokondri DNA’sı matrikste bulunur",
      "Matriksteki mitokondri ribozomları",
    ]) {
      await advance.press("Enter");
      await expect(figure).toContainText(key);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (key === "Krista iç zarın kıvrımıdır" && surface === ".guide-section") {
        await captureStudyDiagram(page, diagram, info.outputPath("mitochondrial-cristae-320.png"));
      }
    }
    const example = page.locator(".worked-example").filter({ hasText: "Kristanın sağladığı alanı bul" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${mitochondrionStructureTitle}"]`);
    await expect(solution).toBeHidden();
    if (surface === ".guide-section") await example.getByRole("button", { name: "Çözümün tamamını göster" }).press("Enter");
    else await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(solution).toContainText("Dış zar mitokondriyi çevreler");

    const carbonScope = `${surface} figure[data-section-figure="${glycolysisCarbonTraceTitle}"]`;
    const carbon = page.locator(carbonScope);
    await expect(carbon.locator("svg text").filter({ hasText: /^C$/ })).toHaveCount(6);
    const carbonNext = carbon.getByRole("button", { name: "İleri", exact: true });
    await carbonNext.press("Enter");
    await expect(carbon.locator("svg text").filter({ hasText: /^C$/ })).toHaveCount(12);
    await expect(carbon).toContainText("Altı karbon, üçer karbonlu iki kola dağıldı");
    await carbonNext.press("Enter");
    await expect(carbon.getByText("1 NADH · 2 ATP", { exact: true })).toHaveCount(2);
    await expect(carbon.getByText("Toplam ATP: 4 − 2 = 2 net", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope: carbonScope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, carbon.getByRole("img"), info.outputPath("glycolysis-carbon-320.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
