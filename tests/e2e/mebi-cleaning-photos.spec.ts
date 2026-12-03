import { expect, test } from "@playwright/test";
import { cleaningComparisonTitle, cleaningSamples, dropletRinseTitle } from "../../src/learning/mebiCleaningSamples";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads and enlarges the three verified cleaning photos offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=sabun-deterjan-temizlik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-191", ".cheat-section"],
  ]) {
    await page.goto(route);
    for (const [index, sample] of cleaningSamples.entries()) {
      const part = page.locator(section).filter({ has: page.getByRole("heading", { name: sample.title, exact: true }) });
      const picture = part.getByRole("figure", { name: sample.title, exact: true }).getByRole("img", { name: sample.observed });
      await expect.poll(() => picture.evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight])).toEqual([[406, 620], [620, 463], [620, 412]][index]);
      await expect(part.getByRole("link", { name: new RegExp(sample.author) })).toHaveAttribute("href", sample.source);
      if ("licence" in sample) {
        await expect(part.getByRole("link", { name: sample.licence.label, exact: true })).toHaveAttribute("href", sample.licence.url);
      }
    }
    const sample = cleaningSamples[1];
    const open = page.locator(section).getByRole("button", { name: `${sample.title}: görseli büyüt`, exact: true });
    await open.press("Enter");
    await expect(page.getByRole("dialog", { name: sample.title, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();

    const table = page.locator(section).filter({ has: page.getByRole("heading", { name: cleaningComparisonTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(6);
    const scope = `${section} figure[data-section-figure="${dropletRinseTitle}"]`;
    const model = page.locator(scope);
    const control = model.getByRole("slider", { name: "Aşama", exact: true });
    await control.press("Home");
    await expect(model.getByRole("img").getByText("1 · Yağlı kir yüzeyde", { exact: true })).toBeVisible();
    await control.press("End");
    await expect(model.getByRole("img").getByText("3 · Yağ damlası ayrılır", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
