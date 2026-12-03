import { expect, test } from "@playwright/test";
import { boilingExternalPressureTitle } from "../../src/learning/mebiBoilingPressure";
import { brownMotionTitle } from "../../src/learning/mebiBrownMotion";
import { closedVaporTitle } from "../../src/learning/mebiClosedVapor";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares two kinds of motion in both readers and reuses the figures in the existing stories", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [
    ["./#/lesson?id=gazlar-hal-degisim-plazma", ".guide-section"],
    ["./#/cheatsheets?topic=detail-165", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${brownMotionTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("çarpışmalar arasında doğrusal yol alır");
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await figure.getByRole("slider", { name: "Adım", exact: true }).press("End");
    await expect(figure).toContainText("Bu hareket Brown hareketidir");
    await expect(figure).toContainText("Adım 4.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  for (const [episode, title, proof] of [
    ["plazmanin-yuk-sayaci", brownMotionTitle, "Bu hareket Brown hareketidir."],
    ["buhar-kabinda-iki-yon", closedVaporTitle, "4 buharlaşır, 2 yoğuşur."],
    ["zirvenin-kaynama-derecesi", boilingExternalPressureTitle, "720 mmHg’de saf su yaklaşık 98,5 °C’de kaynar."],
  ]) {
    await page.goto(`./#/academy?id=${episode}`);
    await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
    await page.locator(".academy-example > summary").filter({ hasText: title }).press("Enter");
    const figure = page.locator(`figure[data-section-figure="${title}"]`);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure).toContainText(proof);
  }
  expect(learning(await storage(page))).toEqual(before);
});
