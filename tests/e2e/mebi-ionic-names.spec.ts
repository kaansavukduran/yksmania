import { expect, test } from "@playwright/test";
import { ionChargeTableTitle, sourceSaltTableTitle, variableIonTableTitle } from "../../src/learning/mebiIonicNames";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("reads source ion names and neutral formulas on the two offline surfaces", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=iyonik-bilesik-adlandirma", ".guide-section"], ["./#/cheatsheets?topic=detail-154", ".cheat-section"]]) {
    await page.goto(route);
    const table = (title: string) => page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
    await expect(table(ionChargeTableTitle).getByRole("row")).toHaveCount(7);
    await expect(table(ionChargeTableTitle).getByRole("cell", { name: /asetat/ })).toContainText("CH₃COO⁻ asetat");
    await expect(table(variableIonTableTitle).getByRole("row")).toHaveCount(6);
    await expect(table(variableIonTableTitle).getByRole("cell", { name: /cıva\(I\)/ })).toContainText("Hg₂²⁺ cıva(I)");
    await expect(table(sourceSaltTableTitle).getByRole("row")).toHaveCount(13);
    const aluminum = table(sourceSaltTableTitle).getByRole("row").filter({ hasText: "Al₂O₃ · alüminyum oksit" });
    await expect(aluminum.getByRole("cell", { name: "2×(+3) + 3×(−2) = 0", exact: true })).toBeVisible();
    await expect(table(sourceSaltTableTitle).getByRole("cell", { name: /Al₃O₂/ })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
