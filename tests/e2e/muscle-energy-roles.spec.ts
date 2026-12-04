import { expect, test } from "@playwright/test";
import { muscleEnergySharesTitle, phosphateTransferTitle, twitchTimingTitle } from "../../src/learning/muscleEnergyEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads ATP shares, phosphate and contraction plots in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    const transfer = page.locator(selector(phosphateTransferTitle));
    await expect(transfer).toContainText("ADP’ye fosfat aktarır");
    await transfer.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(transfer).toContainText("ATP’den kreatine fosfat");
    await expect(transfer.getByRole("img").getByText("Kreatin fosfat + ADP", { exact: true })).toBeVisible();

    const energy = page.locator(selector(muscleEnergySharesTitle));
    for (const [step, aerobic, glycolytic] of [[0, 15, 85], [1, 80, 22], [2, 94, 6]]) {
      if (step) await energy.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(energy.getByRole("img").getByText(`≈%${aerobic}`, { exact: true })).toBeVisible();
      await expect(energy.getByRole("img").getByText(`≈%${glycolytic}`, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope: selector(muscleEnergySharesTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    }
    const timing = page.locator(selector(twitchTimingTitle));
    await expect(timing.getByRole("img")).toContainText("Gizli");
    await expect(timing.getByRole("img")).toContainText("Zaman (ms)");
    await expect(timing).toContainText("Tepe yaklaşık 25 ms");
    await timing.getByRole("button", { name: "İleri", exact: true }).click();
    await expect(timing).toContainText("Tepeler kısmen birleşir");
    await timing.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(timing).toContainText("fizyolojik tetanus örneğidir");
    expect(await page.evaluate(svgLayoutAudit, { scope: selector(twitchTimingTitle), figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, timing.getByRole("img"), info.outputPath("kas-tetanus-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
