import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("MGM climate normals keep the month when switching city and open offline in the cheat sheet", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const before = learning(await storage(page));
  const title = "Ankara ve Rize’nin aylık iklim normallerini karşılaştır";
  await page.goto("./#/lesson?id=turkiye-iklimi");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const figure = page.locator(`figure[data-section-figure="${title}"]`);
  await expect(figure).toContainText("Ankara · Ekim: 13,9 °C, 33,4 mm.");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("Rize · Ekim: 17,2 °C, 307,3 mm.");
  await figure.getByRole("slider", { name: /Ay/ }).press("Home");
  await expect(figure).toContainText("Rize · Ocak: 6,9 °C, 223,1 mm.");

  await page.goto("./#/cheatsheets?topic=detail-45");
  const sheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: title, exact: true }) });
  const table = sheet.getByRole("table");
  await expect(table.getByRole("row")).toHaveCount(13);
  const cells = table.getByRole("row").filter({ hasText: "Ekim" }).getByRole("cell");
  await expect(cells).toHaveCount(5);
  for (const [index, value] of ["Ekim", "13,9", "33,4", "17,2", "307,3"].entries()) {
    await expect(cells.nth(index)).toHaveAccessibleName(value);
  }
  await expect(sheet.locator("figure")).toContainText("Ankara · Ekim: 13,9 °C, 33,4 mm.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
