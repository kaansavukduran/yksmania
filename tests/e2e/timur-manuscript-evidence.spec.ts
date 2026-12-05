import { expect, test } from "@playwright/test";
import { timurManuscriptExample, timurManuscriptTitle, timurMuseumRecord } from "../../src/learning/timurManuscriptEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("enlarges the correct manuscript and reads all three dates offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const name = `${timurManuscriptTitle}: görseli büyüt`;
    const section = page.locator(reader).filter({ has: page.getByRole("button", { name, exact: true }) });
    const image = section.getByRole("button", { name, exact: true });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.getByRole("img").evaluate((element: HTMLImageElement) => [element.naturalWidth, element.naturalHeight])).toEqual([840, 1202]);
    await expect(section.getByRole("link", { name: "Kamu malı", exact: true })).toBeVisible();
    await expect(section.locator(`a[href="${timurMuseumRecord}"]`)).toBeVisible();
    await image.press("Enter");
    const dialog = page.getByRole("dialog", { name: timurManuscriptTitle, exact: true });
    await expect(dialog.getByRole("img")).toBeVisible();
    if (reader === ".guide-section") await dialog.screenshot({ path: info.outputPath("timur-met-minyatur.png"), animations: "disabled" });
    await page.keyboard.press("Escape");
    await expect(image).toBeFocused();
    const table = section.getByRole("table");
    for (const [label, year] of [["Ankara Savaşı", "1402"], ["Resmin konusu", "1403"], ["Yazma yaprağı", "1436"]]) {
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: label, exact: true }) });
      await expect(row.getByRole("cell")).toContainText(year);
    }
    const example = page.locator(".worked-example").filter({ hasText: timurManuscriptExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.getByText(/Gortin Kalesi önünde 3 Ağustos 1403/)).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
