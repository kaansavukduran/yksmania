import { expect, test } from "@playwright/test";
import { goldSigns, goldSignTitle, matterClassification, matterTreeTitle, pureMatterTitle, pureWaterMassExample } from "../../src/learning/symbolHistoryAndMatter";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the matter tree and historical gold signs in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=sembolik-dil", ".guide-section"],
    ["./#/cheatsheets?topic=detail-141", ".cheat-section"],
  ]) {
    await page.goto(route);
    const classificationScope = `${section} figure[data-section-figure="${matterTreeTitle}"]`;
    const classification = page.locator(classificationScope);
    for (const [index, item] of matterClassification.entries()) {
      if (index > 0) await classification.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const image = classification.getByRole("img");
      await expect(image.getByText(item.label, { exact: true })).toBeVisible();
      await expect(image.getByText(item.category, { exact: true })).toBeVisible();
      await expect(image.getByText(item.example, { exact: true })).toBeVisible();
      await expect(classification).toContainText(item.description);
    }

    const goldScope = `${section} figure[data-section-figure="${goldSignTitle}"]`;
    const gold = page.locator(goldScope);
    for (const [index, sign] of goldSigns.entries()) {
      if (index > 0) await gold.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const image = gold.getByRole("img");
      await expect(image.getByText(sign.period, { exact: true })).toBeVisible();
      await expect(image.getByText(sign.sign, { exact: true })).toBeVisible();
      await expect(gold).toContainText(sign.description);
    }

    for (const title of [goldSignTitle, pureMatterTitle]) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(5);
    }
    for (const scope of [classificationScope, goldScope]) {
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    await expect(page.getByText(pureWaterMassExample.title, { exact: true })).toBeVisible();
  }

  await page.goto("./#/academy?id=harf-etiketi-kapisi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await page.locator(".academy-example > summary").filter({ hasText: goldSignTitle }).press("Enter");
  const storyFigure = page.locator(`.academy-example figure[data-section-figure="${goldSignTitle}"]`);
  for (let i = 1; i < goldSigns.length; i += 1) {
    await storyFigure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  }
  await expect(storyFigure.getByRole("img").getByText("Au", { exact: true })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
