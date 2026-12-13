import { expect, test, type Locator } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { cornerFanTitle, fanShapes, panelQuestion } from "../../src/learning/cornerFan";
import { workshopLink } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });

test("constructs a fan one diagonal at a time by keyboard and opens the two drawings offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  const lesson = "tyt-geo-cokgenler-032";
  await page.goto("./" + workshopLink(lesson, cornerFanTitle));

  const scene = page.locator('.corner-fan[data-mode="lesson"]');
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const audit = async (area: Locator) => {
    expect(await area.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect((await page.evaluate(svgLayoutAudit, { scope: ".corner-fan", explore: false })).issues).toEqual([]);
  };
  const image = scene.getByRole("img");
  const cuts = image.locator("[data-cut]");
  const triangles = image.locator("[data-triangle]");
  await expect(button("Altıgen")).toHaveAttribute("aria-pressed", "true");
  await press("AB");
  await expect(scene).toContainText("AB zaten bir kenar.");
  await expect(cuts).toHaveCount(0);
  await press("AD");
  await expect(button("AD")).toHaveAttribute("aria-pressed", "true");
  await expect(image.locator("[data-region]")).toHaveCount(2);
  await expect(triangles).toHaveCount(0);
  await expect(cuts).toHaveCSS("animation-name", "none");
  await expect(scene).toContainText("ABCD (dörtgen), ADEF (dörtgen)");
  await press("AC");
  await expect(triangles).toHaveCount(2);
  await press("AE");
  await expect(triangles).toHaveCount(4);
  await expect(scene).toContainText("720° ÷ 6 = 120°");
  await audit(scene);
  await press("AD");
  await expect(button("AD")).toHaveAttribute("aria-pressed", "false");
  await expect(triangles).toHaveCount(2);
  await expect(scene).not.toContainText("720° ÷ 6 = 120°");
  for (const { name, n } of fanShapes) {
    await press(name);
    await expect(button(name)).toHaveAttribute("aria-pressed", "true");
    await expect(cuts).toHaveCount(0);
    await expect(image.locator("text")).toHaveCount(n);
    await press("AC");
    await audit(scene);
  }
  await press("Çizgileri temizle");
  await expect(cuts).toHaveCount(0);

  const feedback = scene.getByRole("status");
  const correct = panelQuestion.options[panelQuestion.correct];
  await press(panelQuestion.options[0].text);
  await expect(feedback).toBeEmpty();
  await press("Açıyı kontrol et");
  await expect(feedback).toContainText(panelQuestion.options[0].why);
  await press(correct.text);
  await expect(feedback).toBeEmpty();
  await expect(scene).not.toContainText(correct.why);
  await press("Açıyı kontrol et");
  await expect(feedback).toContainText(correct.why);

  await page.goto("./#/cheatsheets?topic=topic-" + lesson);
  const sheet = page.locator('.cheat-section .corner-fan[data-mode="sheet"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet).toContainText("1 köşegen · 2 bölge · 0 üçgen");
  await expect(sheet).toContainText("3 köşegen · 4 bölge · 4 üçgen");
  await expect(sheet).not.toContainText(correct.why);
  await audit(sheet);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
