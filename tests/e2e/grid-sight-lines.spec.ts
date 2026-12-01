import { expect, test } from "@playwright/test";
import { gridSightLinesLesson, gridSightLinesTitle } from "../../src/learning/gridSightLines";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("Görüş çizgisi klavyeyle değişir, Kopya Kağıdı çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto(`./#/lesson?id=${gridSightLinesLesson}`);
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: gridSightLinesTitle, exact: true }).click();
  const selector = `figure[data-section-figure="${gridSightLinesTitle}"]`;
  const figure = page.locator(selector);
  await expect(figure.getByRole("img")).toHaveAccessibleName(/Engel, yatayda ve düşeyde 2 ile 3 arasında/);
  await expect(figure).toContainText("P, H’yi göremiyor");
  const target = figure.getByRole("slider", { name: /Hedefin yüksekliği/ });
  await target.press("End");
  await expect(figure).toContainText("P, H’yi görüyor");
  await target.press("ArrowLeft");
  await expect(figure).toContainText(/5,5 birim.*P, H’yi görüyor/);
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("P için sağ kenardaki kör aralık 2–4,5 birim");
  await next.press("Enter");
  await expect(figure).toContainText("Q için sağ kenardaki kör aralık 0–1 birim");
  await target.press("Home");
  await expect(figure).toContainText("Q, H’yi göremiyor");
  await expect(figure).toContainText("P, bu hedefi görüyor");
  const audit = await page.evaluate(svgLayoutAudit, { scope: selector, explore: true });
  expect(audit.issues).toEqual([]);
  const drawing = figure.getByRole("img");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("gorus-cizgisi-320.png") });

  await page.goto(`./#/cheatsheets?topic=topic-${gridSightLinesLesson}`);
  const sheet = page.locator(".cheat-section").filter({
    has: page.getByRole("heading", { name: gridSightLinesTitle, exact: true }),
  });
  await expect(sheet.getByRole("table").getByRole("row")).toHaveCount(4);
  await expect(sheet.locator(selector)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

  await page.goto(`./#/topic?id=topic-${gridSightLinesLesson}&mode=questions`);
  const sources = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const all = sources.getByRole("button", { name: /Tümünü göster/ });
  if (await all.isVisible()) await all.click();
  await expect(sources.locator('a[href$="yks_2022_tyt.pdf#page=37"]')).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
