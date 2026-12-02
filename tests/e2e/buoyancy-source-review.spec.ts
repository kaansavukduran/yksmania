import { expect, test } from "@playwright/test";
import { buoyancyPracticeGroup, buoyancyRepairGroup, buoyancySourceReviewTitle } from "../../src/learning/buoyancySourceReview";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads the source decision table, a worked figure and unscored repairs offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [path, root, sheet] of [
    ["./#/lesson?id=sivilarin-kaldirma-kuvveti", ".guide-recall", false],
    ["./#/cheatsheets?topic=detail-126", ".cheat-recall", true],
  ] as const) {
    await page.goto(path);
    const area = page.locator(sheet ? ".cheat-section" : ".guide-section").filter({
      has: page.getByRole("heading", { name: buoyancySourceReviewTitle, exact: true }),
    });
    await expect(area.getByRole("columnheader")).toHaveText(["Verilen koşul", "İlk işlem", "Kontrol"]);
    await expect(area.getByRole("row")).toHaveCount(6);
    const example = page.locator(".worked-example").filter({
      has: page.getByText("Tam batık kutunun yer değiştirdiği su", { exact: true }),
    });
    await example.locator(":scope > summary").press("Enter");
    if (sheet) await example.locator(".cheat-solution > summary").press("Enter");
    else await example.getByRole("button", { name: "İlk adımı göster", exact: true }).press("Enter");
    const figure = example.locator('figure[data-section-figure="Arşimet: yer değiştiren sıvının ağırlığı"]');
    await figure.getByRole("slider", { name: "Batan hacim", exact: true }).press("End");
    await expect(figure).toContainText("Batan hacim 2 L, taşan hacim 2 L");
    for (const [groupName, count, mark, answer] of [
      [buoyancyPracticeGroup, 10, "Ağırlığı 4 N olan 1 L blok", "6 N aşağı çeker"],
      [buoyancyRepairGroup, 4, "Kaldırma 11 N, ağırlık 4 N.", "7 N aşağı"],
    ] as const) {
      const group = page.locator(`${root} .recall-group`).filter({ has: page.locator("summary").filter({ hasText: groupName }) });
      const item = group.locator(sheet ? ".cheat-recall-card" : "details").filter({ hasText: mark });
      await expect(item).toBeHidden();
      await group.locator(":scope > summary").press("Enter");
      await expect(group.locator(sheet ? ".cheat-recall-card" : "details")).toHaveCount(count);
      await expect(item.getByText(answer, { exact: false })).toBeHidden();
      if (sheet) await item.getByRole("button", { name: "Yanıtı göster" }).press("Enter");
      else await item.locator("summary").press("Enter");
      await expect(item.getByText(answer, { exact: false })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
