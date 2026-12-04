import { expect, test } from "@playwright/test";
import { motorUnitsTitle, neuromuscularTitle } from "../../src/learning/neuromuscularEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows motor units and the neuromuscular signal in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=kas-doku"],
    [".cheat-section", "cheatsheets?topic=detail-304"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = (title: string) => `${surface} figure[data-section-figure="${title}"]`;
    const motorUnit = page.locator(selector(motorUnitsTitle));
    await expect(motorUnit.getByRole("img").getByText("Etkin", { exact: true })).toHaveCount(2);
    await motorUnit.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(motorUnit.getByRole("img").getByText("Etkin", { exact: true })).toHaveCount(5);

    const signal = page.locator(selector(neuromuscularTitle));
    await expect(signal.getByRole("img")).toContainText("Asetilkolin");
    for (const [label, readout] of [
      ["Na⁺", "kas zarını depolarize eder"],
      ["Ca²⁺", "retikulumdan çıkan Ca²⁺"],
      ["Bağlanma bölgeleri açık", "troponine bağlanır"],
      ["ATP kullanan pompa", "Ca²⁺ pompalarla depoya taşınır"],
    ]) {
      await signal.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(signal.getByRole("img").getByText(label, { exact: true })).toBeVisible();
      await expect(signal).toContainText(readout);
      expect(await page.evaluate(svgLayoutAudit, { scope: selector(neuromuscularTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (surface === ".guide-section") await captureStudyDiagram(page, signal.getByRole("img"), info.outputPath("kalsiyum-depoya-320.png"));
    const map = page.locator(selector("Sarkomer haritası: Z, A, I ve H"));
    await expect(map.getByRole("img")).toContainText("A bandı");
    const bridge = page.locator(selector("Kalsiyum kilidi ve çapraz köprü döngüsü"));
    await expect(bridge).toContainText("Ca²⁺ troponine bağlanır");
    await bridge.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(bridge).toContainText("miyozin başı aktine bağlanır");
  }
  expect(learning(await storage(page))).toEqual(before);
});
