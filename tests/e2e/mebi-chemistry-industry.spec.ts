import { expect, test } from "@playwright/test";
import { chemistryProfessionFields, chemistryProfessionsTitle, industryFields, industryFieldsTitle, industryWaterExample } from "../../src/learning/industryFields";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads six sectors and five work roles in the course and cheat sheet offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=kimya-disiplinleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-140", ".cheat-section"],
  ]) {
    await page.goto(route);
    const industryScope = `${section} figure[data-section-figure="${industryFieldsTitle}"]`;
    const professionsScope = `${section} figure[data-section-figure="${chemistryProfessionsTitle}"]`;
    for (const [scope, items] of [[industryScope, industryFields], [professionsScope, chemistryProfessionFields]] as const) {
      const figure = page.locator(scope);
      for (const [index, item] of items.entries()) {
        if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(figure).toContainText(item.task);
        const image = figure.getByRole("img");
        if ("thing" in item) {
          await expect(image.getByText(item.name, { exact: true })).toBeVisible();
          await expect(image.getByText(item.thing, { exact: true })).toBeVisible();
          await expect(figure).toContainText(item.question);
        } else {
          await expect(image.getByText(item.short, { exact: true })).toBeVisible();
        }
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    for (const [title, rows] of [[industryFieldsTitle, 7], [chemistryProfessionsTitle, 6]] as const) {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(rows);
    }
    await expect(page.getByText(industryWaterExample.title, { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
