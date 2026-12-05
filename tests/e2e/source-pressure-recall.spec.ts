import { expect, test } from "@playwright/test";
import { pressureMixedGroup, pressureRepairGroup } from "../../src/learning/sourcePressureRecall";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reveals pressure predictions and repairs only when requested in both offline readers", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [path, recall] of [
    ["./#/lesson?id=basinc", ".guide-recall"],
    ["./#/cheatsheets?topic=detail-125", ".cheat-recall"],
  ]) {
    await page.goto(path);
    const first = page.locator(".reading-prediction");
    await expect(first.getByText(/Basınç azalır/)).toBeHidden();
    await first.locator("summary").press("Enter");
    await expect(first.getByText(/Basınç azalır/)).toBeVisible();

    const mixed = page.locator(`${recall} .recall-group`).filter({ has: page.getByText(pressureMixedGroup, { exact: false }) });
    const repair = page.locator(`${recall} .recall-group`).filter({ has: page.getByText(pressureRepairGroup, { exact: false }) });
    for (const [group, count] of [[mixed, 8], [repair, 4]] as const) {
      await expect(group).not.toHaveAttribute("open", "");
      await group.locator(":scope > summary").press("Enter");
      await expect(group.locator("details, article")).toHaveCount(count);
    }
    const last = repair.locator("details, article").last();
    await expect(last.getByText(/Yeni basınç 120/)).toBeHidden();
    await last.locator("summary, button").press("Enter");
    await expect(last.getByText(/Yeni basınç 120/)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("reopens the published pressure learner's exact reading position", async ({ page }) => {
  await prepare(page);
  for (const [step, section] of [
    [4, "Durgun sıvıda düşey derinliği ölç"],
    [30, "Sprey şişesinde sıvı uca nasıl çıkar?"],
  ] as const) {
    const savedPosition = { step, guided: false, sectionCount: 31 };
    await page.evaluate((position) => new Promise<void>((resolve, reject) => {
      const request = indexedDB.open("yksmania", 2);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const database = request.result;
        const transaction = database.transaction("state", "readwrite");
        const store = transaction.objectStore("state");
        const record = store.get("current");
        record.onsuccess = () => {
          const state = record.result;
          state.explorations["guide:basinc"] = position;
          store.put(state, "current");
        };
        transaction.oncomplete = () => { database.close(); resolve(); };
        transaction.onerror = transaction.onabort = () => { database.close(); reject(transaction.error); };
      };
    }), savedPosition);
    await page.goto("./#/lesson?id=basinc");
    await page.reload();
    await expect(page.locator(".learning-journey")).toContainText(section);
    expect((await storage(page)).explorations["guide:basinc"]).toEqual(savedPosition);
  }
});
