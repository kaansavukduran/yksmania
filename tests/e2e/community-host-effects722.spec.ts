import { expect, test } from "@playwright/test";
import { hostEffectCases, hostEffectsTitle, remoraObservationTitle } from "../../src/learning/communityHostEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("inspects the shark and changes host roles on both readers offline", async ({ page, context }, info) => {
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
    const opener = page.locator(surface).getByRole("button", { name: `${remoraObservationTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => opener.getByRole("img").evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(800);
    await opener.press("Enter");
    const dialog = page.getByRole("dialog", { name: remoraObservationTitle, exact: true });
    await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
    if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath("remora.png") });
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
    const figure = page.locator(`${surface} figure[data-section-figure="${hostEffectsTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, example] of hostEffectCases.entries()) {
      if (index) await next.press("Enter");
      await expect(figure.getByText(example.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath(`host-${index}.png`));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
