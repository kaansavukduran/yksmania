import { expect, test } from "@playwright/test";
import { airDistillationTitle, nitrogenDewarLicence, nitrogenDewarTitle } from "../../src/learning/mebiAirDistillation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the pure gas boundaries and opens the authentic Dewar image offline", async ({ page, context }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=maddenin-halleri", ".guide-section"], ["./#/cheatsheets?topic=detail-161", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${airDistillationTitle}"]`;
    const diagram = page.locator(scope);
    const range = diagram.getByRole("slider", { name: /^Sıcaklık/ });
    await expect(diagram).toContainText("−190 °C · N₂: Gaz · O₂: Sıvı.");
    if (section === ".guide-section") await captureStudyDiagram(page, diagram.locator("svg"), testInfo.outputPath("air-boundaries.png"));
    await range.press("Home");
    await expect(diagram).toContainText("−205 °C · N₂: Sıvı · O₂: Sıvı.");
    await range.press("End");
    await expect(diagram).toContainText("−175 °C · N₂: Gaz · O₂: Gaz.");
    await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram).toContainText("O₂ bakımından zenginleşir");
    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: airDistillationTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row").nth(1)).toContainText("%78");
    await expect(table.getByRole("row").nth(2)).toContainText("−183 °C");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const figure = page.getByRole("figure", { name: nitrogenDewarTitle, exact: true });
    const media = figure.getByRole("img");
    await expect.poll(() => media.evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([600, 400]);
    const open = figure.getByRole("button", { name: `${nitrogenDewarTitle}: görseli büyüt`, exact: true });
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: nitrogenDewarTitle, exact: true });
    await expect(dialog.getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(open).toBeFocused();
    await expect(page.getByRole("link", { name: "CC BY-SA 4.0", exact: true })).toHaveAttribute("href", nitrogenDewarLicence);
  }
  expect(learning(await storage(page))).toEqual(before);
});
