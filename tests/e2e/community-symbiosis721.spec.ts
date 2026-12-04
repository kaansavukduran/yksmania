import { expect, test } from "@playwright/test";
import { anemoneObservationTitle, lichenObservationTitle, symbiosisExchangeCases, symbiosisExchangeTitle } from "../../src/learning/communitySymbiosisEvidence";
import { cloverNodulesTitle } from "../../src/learning/rootMineralEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads authentic symbiosis photos and both exchange directions without changing learning state offline", async ({ page, context }, info) => {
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
    for (const [title, width] of [[cloverNodulesTitle, 811], [lichenObservationTitle, 1050], [anemoneObservationTitle, 1050]] as const) {
      const button = page.locator(surface).getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => button.getByRole("img").evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(width);
      await button.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(button).toBeFocused();
    }
    const figure = page.locator(`${surface} figure[data-section-figure="${symbiosisExchangeTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, example] of symbiosisExchangeCases.entries()) {
      if (index) await next.press("Enter");
      await expect(figure.getByText(example.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`exchange-${index}.png`));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
