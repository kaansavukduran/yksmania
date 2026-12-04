import { expect, test } from "@playwright/test";
import { beeFlowerTitle, buffaloPastureTitle, mutualismEvidenceTitle, pollinationEvidenceSteps } from "../../src/learning/communityMutualismEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("opens the field photographs and follows the transfer steps offline", async ({ page, context }, info) => {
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
    for (const [title, key] of [[buffaloPastureTitle, "manda"], [beeFlowerTitle, "ari"]] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const opener = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => opener.getByRole("img").evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(1050);
      await opener.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`${key}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }
    const diagram = page.locator(`${surface} figure[data-section-figure="${mutualismEvidenceTitle}"]`);
    const next = diagram.getByRole("button", { name: "İleri", exact: true });
    for (const [index, state] of pollinationEvidenceSteps.entries()) {
      if (index) await next.press("Enter");
      await expect(diagram.getByText(state.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath(`toz-${index}-320.png`));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
