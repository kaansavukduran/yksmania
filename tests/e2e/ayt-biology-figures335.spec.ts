import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("AYT biology diagrams and keyboard readouts are available offline without changing learning records", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await page.getByLabel("Yalnızca yazı boyutu %", { exact: true }).fill("200");
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const before = learning(await storage(page));

  const nephronTitle = "Atılan miktar için üç işlem bilançosu";
  await page.goto("./#/lesson?id=nefron-isleyisi");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: nephronTitle, exact: true }).click();
  const nephron = page.locator(`figure[data-section-figure="${nephronTitle}"]`);
  await expect(nephron.getByRole("img")).toHaveAccessibleName(/kılcal damar/);
  const returning = nephron.getByRole("slider", { name: /Geri emilen/ });
  await returning.press("Home");
  await returning.press("ArrowRight");
  await expect(nephron).toContainText("100 − 5 + 10 = 105 birim");
  await returning.press("End");
  await expect(nephron).toContainText("100 − 100 + 10 = 10 birim");
  await expect(nephron).toContainText("kandan tübüle 10 birim daha eklenir");

  await page.goto("./#/cheatsheets?topic=detail-320");
  const backToSheets = page.getByRole("button", { name: "Kopya Kağıtları’na dön", exact: true });
  await expect(backToSheets).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  const nephronSheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: nephronTitle, exact: true }) });
  await nephronSheet.getByRole("slider", { name: /Geri emilen/ }).press("End");
  await expect(nephronSheet).toContainText("100 − 100 + 10 = 10 birim");

  await page.goto("./#/cheatsheets?topic=detail-336");
  const lightTitle = "Işık artışı ve doygunluk platosu";
  const lightSheet = page.locator(".cheat-section").filter({ has: page.getByRole("heading", { name: lightTitle, exact: true }) });
  await expect(lightSheet.getByRole("img")).toHaveAccessibleName(/CO₂/);
  const brightness = lightSheet.getByRole("slider", { name: /Işık şiddeti/ });
  await brightness.press("Home");
  await expect(lightSheet).toContainText("düşük CO₂'de hız 0, yüksek CO₂'de 0");
  await brightness.press("End");
  await expect(lightSheet).toContainText("düşük CO₂'de hız 2,97, yüksek CO₂'de 5,94");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await backToSheets.press("Enter");
  await expect(page).toHaveURL(/#\/cheatsheets$/);
  expect(learning(await storage(page))).toEqual(before);
});
