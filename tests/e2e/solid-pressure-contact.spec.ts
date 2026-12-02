import { expect, test } from "@playwright/test";
import { blockSupportTitle, faceComparisonTitle } from "../../src/learning/solidPressureContact";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("turns the block and varies ground support in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=basinc", ".guide-section"],
    ["./#/cheatsheets?topic=detail-125", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const faces = page.locator(selector(faceComparisonTitle));
    await expect(faces).toContainText("3.000 Pa");
    await faces.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(faces).toContainText("6.000 Pa");

    const contact = page.locator(selector(blockSupportTitle));
    const force = contact.getByRole("slider", { name: "Uygulanan düşey kuvvet" });
    await expect(contact).toContainText("Zemin tepkisi 50 N. Zemine yapılan basınç 2.500 Pa.");
    await force.press("Home");
    await expect(contact).toContainText("Zemin tepkisi 110 N. Zemine yapılan basınç 5.500 Pa.");
    await force.press("End");
    await expect(contact).toContainText("Temas kesilir ve blok yukarı ivmelenir.");
    await force.press("ArrowLeft");
    await force.press("ArrowLeft");
    await expect(contact).toContainText("Temas sınırında zemin yük taşımaz.");
    for (const width of [320, 375, 430, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      for (const title of [faceComparisonTitle, blockSupportTitle]) {
        expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
