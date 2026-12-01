import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("the enzyme story reads temperature observations and keeps the separate challenge hidden offline", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/academy?id=enzim-firininin-sicaklik-grafigi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const title = "Sıcaklık grafiğinde ölçümü tahminden ayır";
  const figure = page.locator(`figure[data-section-figure="${title}"]`);
  const before = learning(await storage(page));
  await expect(figure).toContainText("20 °C’de göreli hız 4 birim");
  await expect(figure.getByRole("img")).toHaveAccessibleName(/Aradaki sıcaklıklarda ölçüm gösterilmiyor/);
  await expect(figure).not.toContainText("50 °C");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("30 °C’de göreli hız 7 birim");
  await expect(page.getByText("İkinci Hız Grafiği", { exact: true })).toHaveCount(0);

  await page.goto("./#/cheatsheets?topic=detail-8");
  const sheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: title, exact: true }) });
  await expect(sheet.getByRole("table").getByRole("row")).toHaveCount(4);
  await sheet.locator("figure").getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sheet).toContainText("30 °C’de göreli hız 7 birim");
  expect(learning(await storage(page))).toEqual(before);
});
