import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "İki askıdan tek askıya geçince plak ne kadar iner?";

test("Askı çizimi, Pisagor adımı ve Kopya Kağıdı dar ekranda çevrimdışı çalışır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=tyt-geo-cember-aci-040");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: title, exact: true }).click();

  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector).first();
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/iki askıyla ve en üst çevre noktasından tek iple/);
  await expect(figure).toContainText("Tek ipte plağın en alt noktası 8 cm daha aşağıda.");
  await expect(figure).not.toContainText("Yarıçap r =");
  await drawing.screenshot({ path: info.outputPath("aski-320.png") });
  await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(figure).toContainText("= 13 cm.");
  const slider = figure.getByRole("slider", { name: "Plağın düşey inişi" });
  await slider.press("End");
  await expect(figure).toContainText("Kiriş çap, yarısı yarıçap olur.");
  await slider.press("ArrowLeft");
  await expect(figure).toContainText("= 12,2 cm.");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("kiriş-320.png") });
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-cember-aci-040");
  await expect(page.locator(".cheat-section").locator(selector).getByRole("slider")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
