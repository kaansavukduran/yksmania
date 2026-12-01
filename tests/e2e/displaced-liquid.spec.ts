import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Arşimet: yer değiştiren sıvının ağırlığı";

test("Batan hacim, taşan sıvı ve kaldırma oku çevrimdışı birlikte değişir", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=sivilarin-kaldirma-kuvveti");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector);
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/ölçü kabı, taşan sıvıyı gösterir/);
  await expect(figure).toContainText("Su. Batan hacim 1 L, taşan hacim 1 L.");
  const volume = figure.getByRole("slider", { name: /Batan hacim/ });
  await volume.press("Home");
  await expect(figure).toContainText("kaldırma kuvveti sıfır");
  await volume.press("End");
  await expect(figure).toContainText("Su. Batan hacim 2 L, taşan hacim 2 L.");
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("Yağ. Batan hacim 2 L, taşan hacim 2 L.");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("tasirma-kabi-320.png") });
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-126");
  await expect(page.locator(".cheat-section").locator(selector).getByRole("slider")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.goto("./#/academy?id=tasirma-kabinin-bileti");
  await expect(page.getByText(/Ek pratik.*sayısal kuvvet hesabı/)).toBeVisible();
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).click();
  await expect(page.locator(selector).getByRole("slider")).toBeVisible();
  await expect(page.locator(selector)).not.toContainText("30 N");
  await page.getByRole("button", { name: "Göreve geç", exact: true }).click();
  await expect(page.getByText("Güverte Hâlâ Kuru", { exact: true })).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
