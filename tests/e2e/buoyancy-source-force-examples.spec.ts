import { expect, test } from "@playwright/test";
import { barPressureSourceTitle, ropeForceSourceTitle } from "../../src/learning/buoyancySourceForceExamples";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens tension directions and both pressure surfaces offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [path, section] of [
    ["./#/lesson?id=sivilarin-kaldirma-kuvveti", ".guide-section"],
    ["./#/cheatsheets?topic=detail-126", ".cheat-section"],
  ]) {
    await page.goto(path);
    const selector = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const rope = page.locator(selector(ropeForceSourceTitle));
    const forward = rope.getByRole("button", { name: "İleri", exact: true });
    for (const [stage, message] of [
      [0, "İp 18 N yukarı çeker"], [1, "İp 7 N aşağı çeker"],
      [2, "10 − 3 = 7 N yukarı"], [3, "Batan hacim 0,3 L"],
    ] as const) {
      if (stage) await forward.press("Enter");
      await expect(rope).toContainText(message);
    }
    const pressure = page.locator(selector(barPressureSourceTitle));
    await expect(pressure).toContainText("50 − 20 = 30 N yukarı");
    await pressure.getByRole("slider", { name: "Üst yüzey derinliği" }).press("End");
    await expect(pressure).toContainText("80 − 50 = 30 N yukarı");
    for (const title of [ropeForceSourceTitle, barPressureSourceTitle]) {
      expect((await page.evaluate(svgLayoutAudit, { scope: selector(title), figuresOnly: true, explore: true })).issues).toEqual([]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
