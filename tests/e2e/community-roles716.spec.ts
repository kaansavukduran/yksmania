import { expect, test } from "@playwright/test";
import { communityRolesStages, communityRolesTitle } from "../../src/learning/communityRolesEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("separates niche, dominance, a keystone role and invasion with evidence offline", async ({ page, context }, info) => {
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
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: communityRolesTitle, exact: true }) });
    const diagram = section.locator(`figure[data-section-figure="${communityRolesTitle}"]`);
    const next = diagram.getByRole("button", { name: "İleri", exact: true });
    for (const [index, stage] of communityRolesStages.entries()) {
      if (index) await next.press("Enter");
      await expect(diagram.getByText(stage.readout, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram.getByRole("img"), info.outputPath(`etki-${index}-320.png`));
    }
    const back = diagram.getByRole("button", { name: "Geri", exact: true });
    await expect(back).toBeFocused();
    await back.press("Enter");
    await expect(diagram.getByText(communityRolesStages[2].readout, { exact: true })).toBeVisible();
    await expect(section.getByRole("rowheader", { name: "Kilit taşı tür", exact: true })).toBeVisible();
    await expect(section.getByRole("rowheader", { name: "İstilacı tür", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
