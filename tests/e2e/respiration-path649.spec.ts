import { expect, test } from "@playwright/test";
import { respirationInputsTitle, respirationPeasTitle } from "../../src/learning/respirationPathEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces fuel entries and compares respirometer controls in the lesson and sheet offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=solunum-oksijenli-bilanco", ".guide-section"],
    ["cheatsheets?topic=detail-338", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const fuelSelector = `${surface} figure[data-section-figure="${respirationInputsTitle}"]`;
    const fuel = page.locator(fuelSelector);
    for (const [index, phrase] of ["Glikoz glikolize girer", "Trioz fosfat", "Krebs ara ürünü", "Enerjinin bir bölümü ısı"].entries()) {
      if (index) await fuel.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(fuel).toContainText(new RegExp(phrase, "i"));
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: fuelSelector })).issues).toEqual([]);
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, fuel.getByRole("img"), info.outputPath("besin-ciktilari-320.png"));
    const peaSelector = `${surface} figure[data-section-figure="${respirationPeasTitle}"]`;
    const pea = page.locator(peaSelector);
    for (const [index, details] of [
      ["Tüketilen O₂: 6 birim. Gazda kalan CO₂: 0 birim.", "Renkli sıvı hazneye doğru ilerler."],
      ["Tüketilen O₂: 6 birim. Gazda kalan CO₂: 6 birim.", "Bu modelde renkli sıvının konumu değişmez."],
      ["Tüketilen O₂: 0 birim. Gazda kalan CO₂: 0 birim.", "Bu modelde renkli sıvının konumu değişmez."],
    ].entries()) {
      if (index) await pea.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      for (const line of details) await expect(pea).toContainText(line);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: peaSelector })).issues).toEqual([]);
      if (surface === ".guide-section" && index < 2) {
        await captureStudyDiagram(page, pea.getByRole("img"), info.outputPath(`bezelye-kontrol-${index}-320.png`));
      }
    }
    await pea.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(pea).toContainText("Gazda kalan CO₂: 6 birim.");
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${respirationPeasTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
