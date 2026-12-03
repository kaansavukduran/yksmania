import { expect, test } from "@playwright/test";
import { chemistryPeriodTitle, historicalCrafts, historicalCraftsTitle, scienceEvidenceSteps, scienceEvidenceTitle } from "../../src/learning/mebiChemistryHistory";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("examines historical crafts and evidence in the lesson, sheet and Aion chapter offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=simyadan-kimyaya", ".guide-section"],
    ["./#/cheatsheets?topic=detail-139", ".cheat-section"],
    ["./#/academy?id=simyacinin-kapali-terazisi", ".academy-example"],
  ]) {
    await page.goto(route);
    const evidenceScope = `${section} figure[data-section-figure="${scienceEvidenceTitle}"]`;
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: scienceEvidenceTitle }).press("Enter");
    } else {
      const craftScope = `${section} figure[data-section-figure="${historicalCraftsTitle}"]`;
      const crafts = page.locator(craftScope);
      for (const [index, { label, object, process }] of historicalCrafts.entries()) {
        if (index > 0) await crafts.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        const image = crafts.getByRole("img");
        for (const value of [label, object, process]) {
          await expect(image.getByText(value, { exact: true })).toBeVisible();
        }
      }
      for (const [heading, rows] of [
        ["İhtiyaçtan maddeyi değiştirmeye", 8],
        ["Araç, teknik ve ürün birbirinin yerine geçmez", 6],
        [chemistryPeriodTitle, 5],
      ] as const) {
        const table = page.locator(section).filter({ has: page.getByRole("heading", { name: heading, exact: true }) }).getByRole("table");
        await expect(table.getByRole("row")).toHaveCount(rows);
      }
      expect(await page.evaluate(svgLayoutAudit, { scope: craftScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }

    const figure = page.locator(evidenceScope);
    for (const [index, { evidence, detail }] of scienceEvidenceSteps.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(evidence, { exact: true })).toBeVisible();
      await expect(figure).toContainText(detail);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: evidenceScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
