import { expect, test } from "@playwright/test";
import { labSafetyExample, labSafetyStages, labSafetyStagesTitle } from "../../src/learning/schoolLabSafety";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads laboratory precautions in the offline lesson, sheet and Aion chapter", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=kimya-guvenlik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-142", ".cheat-section"],
    ["./#/academy?id=etiket-bekcisinin-isi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: labSafetyStagesTitle }).press("Enter");
    } else {
      const table = page.locator(section).filter({ has: page.getByRole("heading", { name: labSafetyStagesTitle, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(5);
      await expect(page.getByText(labSafetyExample.title, { exact: true })).toBeVisible();
    }
    const scope = `${section} figure[data-section-figure="${labSafetyStagesTitle}"]`;
    const figure = page.locator(scope);
    for (const [index, stage] of labSafetyStages.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(stage.short, { exact: true })).toBeVisible();
      await expect(figure.getByRole("img").getByText(stage.marker, { exact: true })).toBeVisible();
      await expect(figure).toContainText(stage.action);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
