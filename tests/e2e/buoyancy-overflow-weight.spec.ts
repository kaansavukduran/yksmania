import { expect, test } from "@playwright/test";
import { overflowComparisonFigures } from "../../src/learning/buoyancyOverflowWeightQuestion";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("reads the overflow data in the question and opens the exact solution offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "sivilarin-kaldirma-kuvveti", search: "Kaldırma kuvveti", title: "Sıvılarda kaldırma kuvveti: yer değiştiren hacmi izle" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (let count = 0; count < 12; count++) {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const fig = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const given = fig(overflowComparisonFigures.figure.title);
  const hint = fig(overflowComparisonFigures.hintFigure.title);
  const solution = overflowComparisonFigures.stepFigures.map(({ title }) => fig(title));
  await expect(given.getByRole("row", { name: "K 250 mL 6 N", exact: true })).toBeVisible();
  await expect(given.getByRole("row", { name: "L 250 mL 0 N", exact: true })).toBeVisible();
  await expect(hint).toHaveCount(0);
  for (const step of solution) await expect(step).toHaveCount(0);
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("math")).toBeVisible();
  const solutionToggle = page.getByRole("button", { name: "Adım adım çözüm", exact: true });
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await page.evaluate(() => {
    const original = IDBTransaction.prototype.addEventListener;
    IDBTransaction.prototype.addEventListener = function (
      this: IDBTransaction,
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions,
    ) {
      if (type === "complete" && this.mode === "readwrite" && this.objectStoreNames.contains("state") && typeof listener === "function") {
        IDBTransaction.prototype.addEventListener = original;
        return original.call(this, type, (event: Event) => {
          Reflect.set(window, "confirmFirstSolutionWrite", () => listener.call(this, event));
        }, options);
      }
      return original.call(this, type, listener, options);
    };
  });
  await solutionToggle.press("Enter");
  await page.waitForFunction(() => typeof Reflect.get(window, "confirmFirstSolutionWrite") === "function");
  await expect(solutionToggle).toHaveAttribute("aria-expanded", "false");
  await expect(nextStep).toHaveCount(0);
  await expect(hint).toBeVisible();
  await page.evaluate(() => Reflect.get(window, "confirmFirstSolutionWrite")());
  await expect(solutionToggle).toHaveAttribute("aria-expanded", "true");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  for (const level of [3, 4, 5]) {
    await expect(solution[level - 3]).toHaveCount(0);
    await nextStep.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
    await expect(solution[level - 3]).toBeVisible();
  }
  await expect(solution[1].getByRole("row", { name: "K 2,5 N 8,5 N", exact: true })).toBeVisible();
  expect(learning({ ...await storage(page), draft: before.draft })).toEqual(learning(before));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.reload();
  await expect(solution[2].getByRole("math")).toBeVisible();
});
