import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const packageTitle = "Paket sayısı ile parça sayısını birlikte tut";
const groupTitle = "Eşit toplamda önce grup büyüklüğünü ele";
const rowTitle = "Geçilen kutuları iki uçtan karşılaştır";

test("compares stock, equal-total groups and two directions in the offline lesson and sheet", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=sayi-problemleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-210", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = (title: string) => `${section} figure[data-section-figure="${title}"]`;
    const stock = page.locator(scope(packageTitle));
    await expect(stock).toContainText("En az bir türün stok sayısı yetmiyor.");
    await stock.getByRole("button", { name: "3 + 2 + 2", exact: true }).press("Enter");
    await expect(stock).toContainText("İki ekip için her türden yeterli kutu var.");

    const groups = page.locator(scope(groupTitle));
    await expect(groups).toContainText("Toplamı 1, hedef 13.");
    await groups.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(groups).toContainText("2 + 11 = 13 ve 1 + 3 + 4 + 5 = 13.");
    await groups.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(groups).toContainText("Stokta tek 3 var.");

    const path = page.locator(scope(rowTitle));
    await expect(path).toContainText("C sağdaki kutudan başlayıp diğer uca gider.");
    await path.getByRole("button", { name: "C sol uçta", exact: true }).press("Enter");
    await expect(path).toContainText("C soldaki kutudan başlayıp diğer uca gider.");
    await path.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(path).toContainText("Sola giderek C’nin kutusundan geçer.");
    await path.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(path).toContainText("A mavi, B mavi, C yeşil.");

    for (const title of [packageTitle, groupTitle, rowTitle]) {
      expect(await page.evaluate(svgLayoutAudit, { scope: scope(title), figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
