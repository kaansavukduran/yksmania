import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const mapTitle = "118 elementi grup ve periyotta bul";
const orderTitle = "Tellür ve iyodun sırasını iki kuralla dene";

test("reads all element cells and compares family and order rules offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=periyodik-sistem", ".guide-section"],
    ["./#/cheatsheets?topic=detail-146", ".cheat-section"],
    ["./#/academy?id=tablonun-adres-karti", ".academy-example"],
  ]) {
    await page.goto(route);
    if (section === ".academy-example") {
      await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
      await page.locator(".academy-example > summary").filter({ hasText: mapTitle }).press("Enter");
    }
    const figure = page.locator(`${section} figure[data-section-figure="${mapTitle}"]`);
    const table = figure.getByRole("table", { name: /Yedi periyot ve 18 grup/ });
    const cells = table.locator(".periodic-element");
    await expect(cells).toHaveCount(118);
    const numbers = (await cells.locator("span").allTextContents()).map(Number).sort((a, b) => a - b);
    expect(numbers).toEqual(Array.from({ length: 118 }, (_, index) => index + 1));
    await expect(table.locator("th[scope=col]")).toHaveCount(19);
    const scroller = figure.getByRole("region", { name: /118 element tablosu/ });
    expect(await scroller.evaluate(node => node.scrollWidth > node.clientWidth)).toBe(true);
    await scroller.press("ArrowRight");
    await expect.poll(() => scroller.evaluate(node => node.scrollLeft)).toBeGreaterThan(0);
    await figure.getByRole("button", { name: "1A · 1", exact: true }).press("Enter");
    await expect(figure).toContainText("H, 1. gruptadır ve bir ametaldir.");
    await expect(table.locator('[data-highlighted="true"] strong')).toHaveText(["Li", "Na", "K", "Rb", "Cs", "Fr"]);
    await figure.getByRole("button", { name: "8A · 18", exact: true }).press("Enter");
    await expect(table.locator('[data-highlighted="true"] strong')).toHaveText(["He", "Ne", "Ar", "Kr", "Xe", "Rn", "Og"]);
    await expect(figure).toContainText("Sütun konumu tek başına oda koşullarındaki hâlini kanıtlamaz.");
    if (section === ".academy-example") continue;

    const orderScope = `${section} figure[data-section-figure="${orderTitle}"]`;
    const order = page.locator(orderScope);
    await expect(order.getByRole("img").getByText("1. I · İyot", { exact: true })).toBeVisible();
    await expect(order).toContainText("126,90 < 127,60");
    await order.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(order.getByRole("img").getByText("1. Te · Tellür", { exact: true })).toBeVisible();
    await expect(order).toContainText("52 < 53");
    expect(await page.evaluate(svgLayoutAudit, { scope: orderScope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
