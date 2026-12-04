import { expect, test } from "@playwright/test";
import { communityInteractionTitle } from "../../src/learning/communityInteractionsEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares six interaction signs in the original species order offline", async ({ page, context }, info) => {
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
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: communityInteractionTitle, exact: true }) });
    const figure = section.locator(`figure[data-section-figure="${communityInteractionTitle}"]`);
    await expect(figure).toContainText("Amensalizm 0/−");
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("iliski-tablosu-320.png"));
    const table = section.getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(6);
    const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Amensalizm", exact: true }) });
    await expect(row.getByRole("cell").nth(0)).toHaveAccessibleName("0");
    await expect(row.getByRole("cell").nth(1)).toHaveAccessibleName("−");
  }
  expect(learning(await storage(page))).toEqual(before);
});
