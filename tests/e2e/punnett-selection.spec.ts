import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Punnett karesini ebeveynlerden kur";

test("Punnett karesinde ebeveyn ve kutu klavyeyle seçilir ve çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/lesson?id=mendel-genetigi");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null) await contents.locator("summary").click();
  await expect(contents.getByRole("button", { name: "Yedi çaprazlamada oranı kutuları sayarak kur", exact: true })).toBeVisible();
  await contents.getByRole("button", { name: title, exact: true }).click();
  const selector = `figure[data-section-figure="${title}"]`;
  const figure = page.locator(selector);
  const drawing = figure.getByRole("img");
  await expect(drawing).toHaveAccessibleName(/Solda birinci, üstte ikinci ebeveynin gametleri/);
  await expect(figure).toContainText("baskın görünüş 1/2, çekinik görünüş 1/2");
  const choice = figure.getByRole("slider", { name: /Kesişim kutusu/ });
  await choice.press("End");
  await expect(figure).toContainText("Kutu 4 · a + a → aa");
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  await next.press("Enter");
  await expect(figure).toContainText("baskın görünüş 3/4, çekinik görünüş 1/4");
  await choice.press("Home");
  await expect(figure).toContainText("Kutu 1 · A + A → AA");
  await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await drawing.screenshot({ path: info.outputPath("punnett-320.png") });
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-26");
  await expect(page.locator(selector)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Yedi çaprazlamada oranı kutuları sayarak kur", exact: true })).toBeVisible();
  await page.goto("./#/academy");
  await page.getByRole("link", { name: "Bezelyenin Dört Kutulu Daveti", exact: true }).click();
  await page.getByRole("button", { name: "İncelemeye geç" }).click();
  const storyFigure = page.locator(selector);
  await expect(storyFigure.getByRole("slider", { name: /Kesişim kutusu/ })).toBeVisible();
  const storyNext = storyFigure.getByRole("button", { name: "İleri", exact: true });
  for (let i = 0; i < 4; i++) {
    await expect(storyFigure).not.toContainText("çekinik görünüş 1/4");
    await storyNext.press("Enter");
  }
  await expect(storyFigure).not.toContainText("çekinik görünüş 1/4");
  await page.getByRole("button", { name: "Göreve geç" }).click();
  await expect(page.getByText("İkinci Bezelye Çekilişi", { exact: true })).toBeVisible();
  await expect(storyFigure).toHaveCount(0);
  expect(learning(await storage(page))).toEqual(before);
});
