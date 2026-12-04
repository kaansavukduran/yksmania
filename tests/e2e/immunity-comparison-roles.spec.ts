import { expect, test } from "@playwright/test";
import { activePassiveTitle, immuneResponseTargetTitle } from "../../src/learning/innateDefenseEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads two immune response comparisons as semantic offline tables", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=bagisiklik-sistemi"],
    [".cheat-section", "cheatsheets?topic=detail-315"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const protection = page.locator(surface).filter({ has: page.getByRole("heading", { name: activePassiveTitle, exact: true }) }).getByRole("table");
    await expect(protection.getByRole("columnheader")).toHaveText(["Özellik", "Aktif", "Pasif"]);
    await expect(protection.getByRole("row", { name: /Bellek Özgül bellek oluşabilir Aktarım kendi başına/ })).toBeVisible();
    const response = page.locator(surface).filter({ has: page.getByRole("heading", { name: immuneResponseTargetTitle, exact: true }) }).getByRole("table");
    await expect(response.getByRole("rowheader")).toHaveText(["Alerji", "Otoimmünite", "Bağışıklık yetersizliği"]);
    await expect(response.getByRole("row", { name: /Otoimmünite Yanıt vücudun kendi yapı/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const firstRow = protection.getByRole("row", { name: /Yanıtın kaynağı/ });
    await expect(firstRow).toHaveCSS("display", "block");
    if (surface === ".guide-section") {
      await firstRow.evaluate((row) => row.scrollIntoView({ block: "start", behavior: "instant" }));
      await expect(firstRow.getByRole("rowheader")).toBeInViewport();
      await page.screenshot({ path: info.outputPath("aktif-pasif-320.png") });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
