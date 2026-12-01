import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const titles = ["Kmax-f grafiği", "Akım-gerilim verisini yorumla", "Yavaşlatma ve kesme"];

test("Fotoelektrik grafikleri Kopya Kağıdı’nda çevrimdışı okunur ve sınır doğru gösterilir", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/cheatsheets?topic=detail-401");
  const figures = titles.map((title) => page.locator(".cheat-section").locator(`figure[data-section-figure="${title}"]`));
  for (const figure of figures) await expect(figure.getByRole("img")).toBeVisible();
  const cutoff = figures[2];
  const slider = cutoff.getByRole("slider");
  await slider.press("Home");
  await expect(cutoff).toContainText("Akım yok");
  for (let i = 0; i < 3; i++) await slider.press("ArrowRight");
  await expect(cutoff).toContainText("0 eV. Akım kesilir");
  const drawing = cutoff.getByRole("img");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("fotoelektrik-kesme-320.png") });
  await slider.press("ArrowRight");
  await expect(cutoff).toContainText("0,2 eV. Akım var");
  expect((await page.evaluate(svgLayoutAudit, {
    scope: '.cheat-section figure[data-section-figure="Yavaşlatma ve kesme"]',
    explore: true,
  })).issues).toEqual([]);

  const example = page.locator(".worked-example").filter({
    has: page.getByText("Aynı ışıkta iki metalin elektron enerjisini karşılaştır", { exact: true }),
  });
  await example.locator("summary").first().click();
  await example.getByText("Çözümü adım adım gör", { exact: true }).click();
  await expect(example.locator('figure[data-section-figure="Kmax-f grafiği"]').getByRole("img")).toBeVisible();
  await page.getByRole("button", { name: "Kendini sına: formülleri gizle", exact: true }).click();
  for (const figure of figures) await expect(figure).toHaveCount(0);
  await page.getByRole("button", { name: "Kendini sına: kapat", exact: true }).click();
  for (const figure of figures) await expect(figure.getByRole("img")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
