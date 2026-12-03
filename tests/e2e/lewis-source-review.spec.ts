import { expect, test } from "@playwright/test";
import { lewisIndependentGroup, lewisRepairGroup } from "../../src/learning/lewisSourceReview";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reveals answers only on demand in both offline Lewis practice readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, area, sheet] of [
    ["./#/lesson?id=kimyasal-turler-lewis", ".guide-recall", false],
    ["./#/cheatsheets?topic=detail-152", ".cheat-recall", true],
  ] as const) {
    await page.goto(route);
    for (const [title, count, given, answer] of [
      [lewisIndependentGroup, 13, "Sr’nin proton sayısı 38", "Toplam 38 − 2 = 36 elektron"],
      [lewisRepairGroup, 2, "Aynı hatayı H₃O⁺ için onar", "H₃O⁺ bütçesi 6 + 3 − 1 = 8"],
    ] as const) {
      const group = page.locator(`${area} .recall-group`).filter({ has: page.locator("summary").filter({ hasText: title }) });
      const cards = group.locator(sheet ? ".cheat-recall-card" : "details");
      const card = cards.filter({ hasText: given });
      await expect(card).toBeHidden();
      await group.locator(":scope > summary").press("Enter");
      await expect(cards).toHaveCount(count);
      await expect(card.getByText(answer, { exact: false })).toBeHidden();
      if (sheet) await card.getByRole("button", { name: "Yanıtı göster" }).press("Enter");
      else await card.locator("summary").press("Enter");
      await expect(card.getByText(answer, { exact: false })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
