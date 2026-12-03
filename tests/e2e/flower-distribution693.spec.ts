import { expect, test } from "@playwright/test";
import { femaleKiwiTitle, flowerDistributionTitle, lilyOvaryTitle, maleKiwiTitle, tigerLilyTitle } from "../../src/learning/flowerDistribution";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("distinguishes plant-level flower distribution and opens four observations offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=cicek-yapisi-ureme", ".guide-section"],
    ["cheatsheets?topic=detail-354", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const diagram = page.locator(`${surface} figure[data-section-figure="${flowerDistributionTitle}"]`);
    const svg = diagram.getByRole("img");
    const firstPlant = svg.getByText("Birey 1", { exact: true });
    const secondPlant = svg.getByText("Birey 2", { exact: true });
    await expect(firstPlant).toBeVisible();
    await expect(secondPlant).toHaveCount(0);
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("tek-evcikli-320.png"));
    await diagram.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(firstPlant).toBeVisible();
    await expect(secondPlant).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath("cift-evcikli-320.png"));
    const comparison = page.locator(surface).filter({ has: page.getByRole("heading", { name: flowerDistributionTitle, exact: true }) }).getByRole("table");
    await expect(comparison.getByRole("rowheader")).toHaveCount(3);
    await expect(comparison.getByRole("rowheader", { name: "Evciklilik", exact: true })).toBeVisible();

    for (const [title, width, alt] of [
      [lilyOvaryTitle, 918, /0,2 milimetrelik siyah ölçek/], [tigerLilyTitle, 1049, /turuncu benekli/],
      [maleKiwiTitle, 1100, /sarı başçıklar/], [femaleKiwiTitle, 1067, /dişicik boruları/],
    ] as const) {
      const open = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumb = open.getByRole("img");
      await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(thumb).toHaveAccessibleName(alt);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`gozlem-${width}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
