import { expect, test } from "@playwright/test";
import { lactateFatesTitle } from "../../src/learning/fermentationFatesEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows lactate from muscle while retaining ethanol and lactate pathways in the study sheet", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const initial = learning(await storage(page));
  for (const [route, section] of [
    ["lesson?id=ayt-fermantasyon", ".guide-section"],
    ["cheatsheets?topic=detail-340", ".cheat-section"],
    ["academy?id=fermantasyonun-geri-donen-kuponu", ".academy-stage"],
  ]) {
    await page.goto(`./#/${route}`);
    if (section === ".academy-stage") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-stage summary").filter({ hasText: lactateFatesTitle }).press("Enter");
    } else {
      const ethanol = page.locator(`${section} figure[data-section-figure="Etanol yolunda karbonun ayrılması"]`);
      const lactate = page.locator(`${section} figure[data-section-figure="Laktat yolunda karbon içeride kalır"]`);
      await expect(ethanol).toContainText("2 asetaldehit");
      await expect(lactate).toContainText("CO₂ ayrılmaz");
      const table = page.getByRole("region", { name: "İki yolu aynı ölçütle karşılaştır tablosu", exact: true }).getByRole("table");
      await expect(table.getByRole("row", { name: /CO₂.*2 mol.*0 mol/ })).toBeVisible();
      await expect(table.getByRole("row", { name: /NADH’den elektron alan madde.*Asetaldehit.*Piruvat/ })).toBeVisible();
    }
    const selector = `${section} figure[data-section-figure="${lactateFatesTitle}"]`;
    const figure = page.locator(selector);
    for (const [step, phrase] of ["Kandaki laktat", "Piruvat oksijenli solunumda işlenebilir.", "Glikoz sentezi enerji gerektirir."].entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText(phrase);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      if (section === ".guide-section" && step !== 1) {
        await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`laktat-yolu-${step}-320.png`));
      }
    }
  }
  await page.goto("./#/cheatsheets?topic=detail-340");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${lactateFatesTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(initial);
});
