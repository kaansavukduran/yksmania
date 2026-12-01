import { expect, test } from "@playwright/test";
import { linearMotionGraphTitle } from "../../src/learning/linearMotionGraphs";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Doğrusal hareketin dört grafiği ders, Kopya Kağıdı ve hikâyede çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=dogrusal-hareket");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: linearMotionGraphTitle, exact: true }).click();
  const selector = `figure[data-section-figure="${linearMotionGraphTitle}"]`;
  const figure = page.locator(selector);
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/yatay eksen saniye/);
  await expect(figure).toContainText("Zaman 1 s · Konum 3 m");
  const time = figure.getByRole("slider", { name: /Zaman/ });
  await time.press("End");
  await time.press("ArrowLeft");
  await time.press("ArrowLeft");
  await expect(figure).toContainText("Zaman 3 s · Konum 7 m");
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("Zaman 3 s · Hız 2 m/s");
  await next.press("Enter");
  await expect(figure).toContainText("Zaman 3 s · Hız 5,5 m/s");
  await time.press("Home");
  await time.press("ArrowRight");
  await expect(figure).toContainText("Zaman 0,5 s · Hız 1,75 m/s");
  await time.press("End");
  await time.press("ArrowLeft");
  await time.press("ArrowLeft");
  await next.press("Enter");
  await expect(figure).toContainText("Zaman 3 s · İvme 1,5 m/s²");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("ivme-zaman-320.png") });

  await page.goto("./#/cheatsheets?topic=detail-116");
  const sheet = page.locator(".cheat-section").filter({
    has: page.getByRole("heading", { name: linearMotionGraphTitle, exact: true }),
  });
  await expect(sheet.getByRole("table").getByRole("row")).toHaveCount(5);
  await expect(sheet.locator(selector)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.goto("./#/academy");
  await page.getByRole("link", { name: "Koridor Sörfünün Hız Kaydı", exact: true }).click();
  await expect(page.getByText(/Ek pratik\. Bu hikâyedeki sayısal ivme hesabı/)).toBeVisible();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  await expect(page.locator(selector).getByRole("slider", { name: /Zaman/ })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
