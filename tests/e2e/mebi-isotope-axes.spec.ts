import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Eksen değişince çekirdek ilişkisini yeniden oku";
const cases = [
  ["A · kütle numarası", "³⁵Cl (35, 17) ve ³⁷Cl (37, 17)"],
  ["n · nötron sayısı", "³⁵Cl (18, 17) ve ³⁷Cl (20, 17)"],
  ["n · nötron sayısı", "²³Na (12, 11) ve ²⁴Mg (12, 12)"],
  ["A · kütle numarası", "¹⁴C (14, 6) ve ¹⁴N (14, 7)"],
  ["n · nötron sayısı", "¹⁴C (8, 6) ve ¹⁴N (7, 7)"],
] as const;

test("reads five isotope graph perspectives and ion charges offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=izotop-izoton-izobar", ".guide-section"],
    ["./#/cheatsheets?topic=detail-145", ".cheat-section"],
    ["./#/academy?id=izotop-ikizlerinin-kimligi", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: title }).press("Enter");
    }
    const scope = `${section} figure[data-section-figure="${title}"]`;
    const figure = page.locator(scope);
    for (const [index, [axis, points]] of cases.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.getByRole("img").getByText(axis, { exact: true })).toBeVisible();
      await expect(figure.getByRole("img").getByText("Z · proton sayısı", { exact: true })).toBeVisible();
      await expect(figure).toContainText(points);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (section === ".academy-example") continue;

    const chargeTable = page.locator(section).filter({
      has: page.getByRole("heading", { name: "İzotop ve yük iki ayrı bilgi", exact: true }),
    }).getByRole("table");
    await expect(chargeTable.getByRole("columnheader")).toHaveText(["Tanecik", "Proton", "Nötron", "Elektron", "Net yük"]);
    const cells = await chargeTable.getByRole("row").evaluateAll(rows =>
      rows.slice(1).map(row => Array.from(row.querySelectorAll(".guide-table-cell-value"), cell => cell.textContent?.trim())),
    );
    expect(cells).toEqual([["³⁵Cl⁻", "17", "18", "18", "−1"], ["³⁷Cl⁻", "17", "20", "18", "−1"], ["³⁷Cl", "17", "20", "17", "0"]]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
