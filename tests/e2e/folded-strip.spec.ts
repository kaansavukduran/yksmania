import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { foldedStripTitle, ribbon } from "../../src/learning/foldedStrip";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("folds paper, aligns an eighth and checks the worked decimal positions offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=rasyonel-sayilar");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: foldedStripTitle, exact: true }).press("Enter");

  const scene = page.locator(".folded-strip");
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const image = scene.getByRole("img");
  const fits = async () => expect(await scene.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await expect(button("Aç ve boya")).toBeDisabled();
  for (const n of [2, 4, 8]) {
    await press("İkiye katla");
    await expect(image.locator("[data-layer]")).toHaveCount(n);
    await expect(image).toHaveAccessibleName(new RegExp(n + " katman"));
  }
  await expect(button("İkiye katla")).toBeDisabled();
  await press("Aç ve boya");
  await expect(image.locator("[data-crease]")).toHaveCount(7);
  const status = scene.locator(".strip-ruler").getByRole("status");
  const slider = scene.getByRole("slider", { name: "Sayı doğrusundaki işaret" });
  const position = (item: string) => image.locator(item).evaluate(el => (el as SVGGElement).getCTM()!.e);
  await expect(scene).not.toContainText("1/8 = 0,125");
  for (let i = 0; i < 4; i++) await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuetext", "0,1");
  await press("Eşleşmeyi kontrol et");
  await expect(status).toContainText("solunda");
  await press("0,025 artır");
  await expect(status).toBeEmpty();
  await expect.poll(async () => Math.abs(await position(".paper-edge") - await position(".decimal-pin"))).toBeLessThan(0.5);
  await press("Eşleşmeyi kontrol et");
  await expect(status).toContainText("1/8 = 0,125");
  await press("Bir parça boya");
  await expect(status).toBeEmpty();
  await expect(image).toHaveAccessibleName(/2 tanesi boyalı/);
  await press("Yeni şerit");
  await expect(image.locator("[data-layer]")).toHaveCount(1);
  await expect(slider).toHaveCount(0);
  const check = button("Yanıtımı kontrol et");
  const feedback = scene.locator(".ribbon-task").getByRole("status");
  await expect(check).toBeDisabled();
  await press(ribbon.options[0].label);
  await check.press("Enter");
  await expect(feedback).toContainText(ribbon.options[0].why);
  await press(ribbon.options[ribbon.correct].label);
  await expect(feedback).toBeEmpty();
  await expect(scene).not.toContainText(ribbon.options[ribbon.correct].why);
  await check.press("Enter");
  await expect(feedback).toContainText(ribbon.options[ribbon.correct].why);
  await fits();

  await page.goto("./#/cheatsheets?topic=detail-202");
  const sheet = page.locator(".cheat-section .folded-strip");
  await expect(sheet.getByRole("img")).toHaveCount(3);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(3);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet).toContainText("2/8 = 1/4 = 0,25");
  await expect(sheet).toContainText("7/8 = 0,875");
  await expect(sheet).not.toContainText(ribbon.options[ribbon.correct].why);
  await fits();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
