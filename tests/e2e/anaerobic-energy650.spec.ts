import { expect, test } from "@playwright/test";
import { anaerobicEnergyTitle } from "../../src/learning/anaerobicEnergyEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes phosphate transfer from proton-driven synthesis offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=solunum-oksijensiz-alicilar", ".guide-section"],
    ["cheatsheets?topic=detail-339", ".cheat-section"],
    ["academy?id=elektron-zincirinin-son-durak-etiketi", ".academy-stage"],
  ]) {
    await page.goto(`./#/${route}`);
    if (surface === ".academy-stage") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-stage summary").filter({ hasText: anaerobicEnergyTitle }).press("Enter");
    }
    const selector = `${surface} figure[data-section-figure="${anaerobicEnergyTitle}"]`;
    const figure = page.locator(selector);
    for (const [step, phrase] of ["Bir ara ürün ADP’ye fosfat verir.", "zar zincirinden geçip nitrata ulaşır", "Protonlar ATP sentazdan geri geçer."].entries()) {
      if (step) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure).toContainText(phrase);
      expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`atp-yolu-${step}-320.png`));
    }
  }
  await page.goto("./#/cheatsheets?topic=detail-339");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.locator(`.cheat-section figure[data-section-figure="${anaerobicEnergyTitle}"]`).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
