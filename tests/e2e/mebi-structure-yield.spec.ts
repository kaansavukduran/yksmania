import { expect, test } from "@playwright/test";
import { etheneStructureTitle, yieldLossTitle } from "../../src/learning/mebiStructureYield";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const content = [
  { title: etheneStructureTitle, lesson: "basit-ve-molekul-formul", topic: "detail-446", episode: "basit-formulun-kucuk-fisi", rows: 4 },
  { title: yieldLossTitle, lesson: "yuzde-verim", topic: "detail-180", episode: "firinin-verim-fisi", rows: 8 },
] as const;

for (const { title, lesson, topic, episode, rows } of content) {
  test(`opens source visual ${lesson} offline in lesson, sheet and story`, async ({ page, context }) => {
    await page.setViewportSize({ width: 320, height: 860 });
    await prepare(page, true);
    const before = learning(await storage(page));
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);

    for (const [route, section] of [
      [`./#/lesson?id=${lesson}`, ".guide-section"],
      [`./#/cheatsheets?topic=${topic}`, ".cheat-section"],
      [`./#/academy?id=${episode}`, ".academy-example"],
    ]) {
      await page.goto(route);
      if (section === ".academy-example") {
        await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
        await page.locator(".academy-example > summary").filter({ hasText: title }).press("Enter");
      } else {
        const table = page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
        await expect(table.getByRole("row")).toHaveCount(rows);
      }
      const scope = `${section} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      const svg = figure.getByRole("img");
      const next = figure.getByRole("button", { name: "İleri", exact: true });
      if (lesson === "basit-ve-molekul-formul") {
        await expect(svg.getByText("CH₂", { exact: true })).toBeVisible();
        await next.press("Enter");
        await expect(svg.getByText("C₂H₄", { exact: true })).toBeVisible();
        await next.press("Enter");
        await expect(svg.getByText("H₂C=CH₂", { exact: true })).toBeVisible();
        await expect(svg.locator("line")).toHaveCount(6);
        expect(await svg.locator("line").evaluateAll((lines) => lines.filter((line) => line.getAttribute("y1") === line.getAttribute("y2")).length)).toBe(2);
      } else {
        await expect(svg.getByText("70 g", { exact: true })).toHaveCount(2);
        await expect(figure).toContainText("70 / 100 × 100 = %70");
        await next.press("Enter");
        await expect(svg.getByText("100 g", { exact: true })).toHaveCount(2);
        await expect(figure).toContainText("70 / 100 × 100 = %70");
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    expect(learning(await storage(page))).toEqual(before);
  });
}
