import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { mirrorSeatTitle } from "../../src/learning/mirrorSeat";
import { workshopLink } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });
test("finds the obstruction before or after reflection in the same offline lesson", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./" + workshopLink("duzlem-ayna", mirrorSeatTitle));
  const lab = page.locator('.mirror-seat[data-mode="lesson"]');
  const sight = lab.getByRole("img");
  const cover = lab.getByRole("checkbox");
  await expect(sight).toHaveAccessibleName(/B koltuğu.*görünüyor/);
  for (const [seat, result, rays] of [["C", /yansıyan ışığın/, 2], ["E", /ulaşmadan/, 1], ["A", /solunda/, 1]] as const) {
    await lab.getByRole("button", { name: seat, exact: true }).press("Enter");
    await expect(sight).toHaveAccessibleName(result);
    await expect(sight.locator("g[fill][data-ray] > line")).toHaveCount(rays);
    await cover.press("Space");
    await expect(sight).toHaveAccessibleName(seat === "A" ? /solunda/ : /görünüyor/);
    await cover.press("Space");
  }
  expect(await lab.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await page.goto("./#/cheatsheets?topic=detail-133");
  const panel = page.locator('.cheat-section .mirror-seat[data-mode="sheet"]');
  await expect(panel.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(panel.getByRole("img").first()).toHaveAccessibleName(/C koltuğu.*yansıyan ışığın/);
  await expect(panel.getByRole("img").last()).toHaveAccessibleName(/E koltuğu.*ulaşmadan/);
  await expect(panel.locator("button,input")).toHaveCount(0);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
