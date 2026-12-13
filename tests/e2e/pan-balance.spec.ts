import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { panBalanceTitle } from "../../src/learning/panBalance";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("balances both pans or repairs a one-sided move and checks a fractional mass offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=birinci-dereceden-denklemler");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: panBalanceTitle, exact: true }).press("Enter");

  const lesson = page.locator(".pan-balance");
  const press = (name: string) => lesson.getByRole("button", { name, exact: true }).press("Enter");
  const image = lesson.getByRole("img");
  const check = async (text: string, expectedSign: number, boxes: number, grams: number) => {
    await expect(lesson.locator(".pan-equation")).toHaveText(text);
    await expect(image).toHaveAccessibleName((expectedSign === 0 ? "Kefeler dengede" :
      expectedSign > 0 ? "Sol kefe aşağıda" : "Sağ kefe aşağıda") + ". " + text);
    const trays = image.locator(".pan-hanger > circle");
    await expect.poll(() => trays.evaluateAll(([left, right]) =>
      Math.sign(Math.round(left.getBoundingClientRect().top - right.getBoundingClientRect().top)),
    )).toBe(expectedSign);
    await expect(image.locator("[data-box]")).toHaveCount(boxes);
    expect(await image.locator("[data-gram]").evaluateAll(nodes =>
      nodes.reduce((mass, node) => mass + Number(node.getAttribute("data-gram")), 0),
    )).toBe(grams);
    expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  };

  await check("3x + 2 = x + 10", 0, 4, 12);
  await press("Yalnız soldan");
  await press("Bir kutu al");
  await check("2x + 2 < x + 10", -1, 3, 12);
  await expect(image.locator(".pan-beam")).toHaveCSS("transition-duration", "0s");
  await press("Sağdan da bir kutu al");
  await check("2x + 2 = 10", 0, 2, 12);
  await press("Yalnız sağdan");
  await press("2 g al");
  await check("2x + 2 > 8", 1, 2, 10);
  await press("Geri al");
  await check("2x + 2 = 10", 0, 2, 12);
  await press("2 g al");
  await check("2x = 8", 0, 2, 8);
  await press("İki tarafı da 2 eşit paya ayır");
  await check("x = 4", 0, 1, 4);
  await expect(lesson).toContainText("3 × 4 + 2 = 14 g");

  await press("Başka denge dene");
  await press("1 g al");
  await press("Bir kutu al");
  await check("3x = 6", 0, 3, 6);
  await press("İki tarafı da 3 eşit paya ayır");
  await check("x = 2", 0, 1, 2);
  await press("3x + 2 = x + 9");
  await press("2 g al");
  await press("Bir kutu al");
  await press("İki tarafı da 2 eşit paya ayır");
  await check("x = 7/2", 0, 1, 3.5);
  await expect(lesson).toContainText("7/2 + 9 = 25/2 g");
  await press("Başa dön");
  await check("3x + 2 = x + 9", 0, 4, 11);

  await page.goto("./#/cheatsheets?topic=detail-203");
  const sheet = page.locator(".cheat-section .pan-balance");
  await expect(sheet.getByRole("img")).toHaveCount(4);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.locator(".pan-equation")).toHaveText(["3x + 2 = x + 9", "2x + 2 = 9", "2x = 7", "x = 7/2"]);
  await expect(sheet.locator('[data-gram="0.5"]')).toHaveCount(1);
  await expect(sheet.locator("input, button")).toHaveCount(0);
  expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
