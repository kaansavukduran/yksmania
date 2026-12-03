import { expect, test } from "@playwright/test";
import { conservationBoundaryTitle } from "../../src/learning/mebiConservationBoundary";
import { multipleRatiosTitle } from "../../src/learning/mebiMultipleRatios";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const routes = [
  {
    lesson: "kutle-korunumu-sabit-oran", topic: "detail-168", episode: "kapali-kutunun-artani", title: conservationBoundaryTitle,
    tableRows: 4, frames: [
      ["İlk 135 g", "Son içerik: 135 g", "135 + 0 − 0 = 135 g"],
      ["Giren 16 g", "Kalan katı: 135 g", "119 + 16 − 0 = 135 g"],
      ["Çıkan 44 g", "Kalan katı: 0 g", "12 + 32 − 44 = 0 g"],
    ],
  },
  {
    lesson: "katli-oranlar", topic: "detail-170", episode: "oran-terazisinin-sabit-kefesi", title: multipleRatiosTitle,
    tableRows: 3, frames: [
      ["Karbon sabit: 12 g", "32 g", "16/32 = 1/2"],
      ["Oksijen sabit: 32 g", "24 g", "24/12 = 2/1"],
    ],
  },
] as const;

for (const { lesson, topic, episode, title, tableRows, frames } of routes) {
  test(`reads ${lesson} with the same data across all three offline readers`, async ({ page, context }) => {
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
        await expect(table.getByRole("row")).toHaveCount(tableRows);
      }
      const scope = `${section} figure[data-section-figure="${title}"]`;
      const figure = page.locator(scope);
      for (const [index, [first, second, result]] of frames.entries()) {
        if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
        await expect(figure.getByRole("img").getByText(first, { exact: true })).toBeVisible();
        await expect(figure.getByRole("img").getByText(second, { exact: true })).toBeVisible();
        await expect(figure).toContainText(result);
      }
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
    expect(learning(await storage(page))).toEqual(before);
  });
}
