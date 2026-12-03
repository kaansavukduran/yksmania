import { expect, test } from "@playwright/test";
import { protonTransferTitle, reactionNotationTitle } from "../../src/learning/mebiReactionNotation";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads phase labels and proton transfer in the updated offline lessons", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section, title, tableRows, first, second, result] of [
    ["./#/lesson?id=tepkimeler-denklemler", ".guide-section", reactionNotationTitle, 7, "Tek gaz fazı", "Gaz ve sıvı", "2 H₂O(s)"],
    ["./#/cheatsheets?topic=detail-175", ".cheat-section", reactionNotationTitle, 7, "Tek gaz fazı", "Gaz ve sıvı", "2 H₂O(s)"],
    ["./#/academy?id=atom-deposunun-muhurleri", ".academy-example", reactionNotationTitle, 0, "Tek gaz fazı", "Gaz ve sıvı", "2 H₂O(s)"],
    ["./#/lesson?id=tepkime-turleri", ".guide-section", protonTransferTitle, 3, "Ürün: 2 H₂O", "Ürün: NH₄Cl(k)", "NH₃(g)"],
    ["./#/cheatsheets?topic=detail-176", ".cheat-section", protonTransferTitle, 3, "Ürün: 2 H₂O", "Ürün: NH₄Cl(k)", "NH₃(g)"],
  ] as const) {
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
    const drawing = figure.getByRole("img");
    await expect(drawing.getByText(first, { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(drawing.getByText(second, { exact: true })).toBeVisible();
    await expect(drawing.getByText(result, { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
