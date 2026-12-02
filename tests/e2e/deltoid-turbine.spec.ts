import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("derives the three-blade source geometry with the archived booklet address offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  const lesson = "tyt-geo-yamuk-deltoid-032";
  const source = "https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=35";
  const figure = 'figure[data-section-figure="Üç deltoid birleşince oluşan açıyı ölç"]';

  await page.goto(`./#/lesson?id=${lesson}`);
  const archive = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = archive.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  await expect(archive.locator(`a[href="${source}"]`)).toBeVisible();

  const model = page.locator(`.guide-section ${figure}`);
  await expect(model.getByRole("img").getByText("O", { exact: true })).toBeVisible();
  await expect(model.getByRole("img").getByText("120°", { exact: true })).toHaveCount(0);
  await expect(model).not.toContainText("köşegen 16");
  const next = model.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(model.getByRole("img").getByText("120°", { exact: true })).toBeVisible();
  await next.press("Enter");
  await expect(model.getByRole("img").getByText("3√3", { exact: true })).toBeVisible();
  await next.press("Enter");
  await expect(model).toContainText("Uzun köşegen 16 birim");
  await model.getByRole("slider", { name: "Uzun kenar" }).press("End");
  await expect(model).toContainText("Uzun köşegen 3 + √229 birim, yaklaşık 18,13");
  expect((await page.evaluate(svgLayoutAudit, { scope: `.guide-section ${figure}`, figuresOnly: true, explore: true })).issues).toEqual([]);

  await page.goto(`./#/cheatsheets?topic=topic-${lesson}`);
  const sheet = page.locator(`.cheat-section ${figure}`);
  await expect(sheet.getByRole("img")).toBeVisible();
  for (let n = 0; n < 3; n++) await sheet.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(sheet).toContainText("Uzun köşegen 16 birim");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
