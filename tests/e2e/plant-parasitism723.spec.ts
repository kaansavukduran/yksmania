import { expect, test } from "@playwright/test";
import { dodderObservationTitle, matureForestTitle, mistletoeObservationTitle, plantHostCases, plantHostExchangeTitle, successionStartTitle } from "../../src/learning/plantParasitismEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("traces plant dependence and mature forest observations on both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ekoloji-komunite", ".guide-section"],
    ["cheatsheets?topic=detail-326", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, width] of [[mistletoeObservationTitle, 950], [dodderObservationTitle, 1050], [matureForestTitle, 712]] as const) {
      const opener = page.locator(surface).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => opener.getByRole("img").evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(width);
      await opener.press("Enter");
      await expect(page.getByRole("dialog", { name: title, exact: true }).getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    const figure = page.locator(`${surface} figure[data-section-figure="${plantHostExchangeTitle}"]`);
    await expect(figure.getByText(plantHostCases[0].detail, { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByText(plantHostCases[1].detail, { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("plant-host-flow.png"));
    const succession = page.locator(`${surface} figure[data-section-figure="${successionStartTitle}"]`);
    await succession.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(succession.getByText(/İkincil: önceki topluluk/)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
