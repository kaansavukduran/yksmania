import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { relations, sensePairs, sensePairsTitle, teaAgain } from "../../src/learning/sensePairs";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("keyboard shortcuts open the selected workshop in both reading modes", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 375, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=sozcukte-anlam");
  const shortcuts = page.locator(".workshop-nav");
  await shortcuts.locator("summary").press("Enter");
  await expect(shortcuts.getByRole("button")).toHaveCount(2);
  await shortcuts.getByRole("button", { name: sensePairsTitle }).press("Enter");
  await expect(page.locator(".player-scene > h2")).toBeFocused();
  await expect(page.locator(".sense-pairs")).toBeVisible();
  await page.getByRole("button", { name: "Tümünü gör", exact: true }).press("Enter");
  await shortcuts.locator("summary").press("Enter");
  await shortcuts.getByRole("button", { name: /Kök sözcüğünü/ }).press("Enter");
  await expect(page.locator(".guide-section > h2:focus")).toContainText("Kök sözcüğünü");
  await expect(shortcuts).not.toHaveAttribute("open", "");
});

test("compares both clues, revises a meaning and reads the worked dictionary offline without earning XP", async ({page, context}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=sozcukte-anlam");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: sensePairsTitle, exact: true }).press("Enter");

  const lesson = page.locator(".sense-pairs");
  const button = (name: string) => lesson.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const result = lesson.getByRole("status");
  const check = button("Yanıtımı kontrol et");
  const book = lesson.getByRole("img");
  const [tea] = sensePairs;
  await expect(check).toBeDisabled();
  await expect(result).toBeEmpty();
  await expect(book).toHaveAccessibleName(/Tahmin: Seçilmedi/);
  const bookmarkX = (leaf: number) => book.locator(`[data-bookmark="${leaf}"]`).evaluate(el => el.getBoundingClientRect().x);
  await press("Bu sabah");
  const leftStart = await bookmarkX(0);
  await press("demledim");
  expect(await bookmarkX(0)).toBeGreaterThan(leftStart);
  await press("Çok anlamlılık");
  await expect(check).toBeDisabled();
  await expect(book.locator("[data-bookmark]")).toHaveCount(1);
  await press("dün");
  const rightEnd = await bookmarkX(1);
  await check.press("Enter");
  await expect(result).toContainText(tea.right.hint);
  await press("Köprünün altından akan");
  expect(await bookmarkX(1)).toBeLessThan(rightEnd);
  await expect(result).toBeEmpty();
  await expect(book.locator("[data-bookmark]")).toHaveCount(2);
  await check.press("Enter");
  await expect(result).toContainText(tea.hint);
  await press("Sesteşlik");
  await expect(lesson).not.toContainText(tea.why);
  await expect(book).toHaveAccessibleName(/Tahmin: Sesteşlik/);
  await check.press("Enter");
  await expect(result).toContainText(tea.why);
  await expect(book).toHaveAccessibleName(/Doğrulanan ilişki: Sesteşlik/);

  await press("İkinci cümleyi değiştir");
  await expect(button("demledim")).toHaveAttribute("aria-pressed", "true");
  await expect(result).toBeEmpty();
  await expect(check).toBeDisabled();
  await expect(book.locator("[data-bookmark]")).toHaveCount(1);
  await press("yudumladım");
  await expect(check).toBeDisabled();
  await press("Aynı anlam");
  await check.press("Enter");
  await expect(result).toContainText(teaAgain.why);
  await press("İkinci cümleyi geri al");
  await expect(button("Köprünün altından akan")).toHaveAttribute("aria-pressed", "false");
  await expect(result).toBeEmpty();
  await expect(check).toBeDisabled();

  for (const pair of sensePairs.slice(1)) {
    await press(pair.word);
    await expect(book.locator("[data-bookmark]")).toHaveCount(0);
    await press(pair.left.clues[pair.left.evidence]);
    await press(pair.right.clues[pair.right.evidence]);
    await press(relations[pair.relation]);
    await expect(lesson).not.toContainText(pair.why);
    await check.press("Enter");
    await expect(result).toContainText(pair.why);
    await press("Seçimleri temizle");
    await expect(check).toBeDisabled();
    await expect(result).toBeEmpty();
  }
  const verifySurface = async () => {
    expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const audit = await new AxeBuilder({ page }).include(".sense-pairs").analyze();
    expect(audit.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
  };
  await verifySurface();
  await page.goto("./#/cheatsheets?topic=detail-266");
  const sheet = page.locator(".cheat-section .sense-pairs");
  await expect(sheet.getByRole("img")).toHaveCount(3);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(3);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  for (const pair of sensePairs) {
    await expect(sheet).toContainText(pair.why);
    for (const usage of [pair.left, pair.right]) {
      await expect(sheet.locator("dt strong", { hasText: usage.clues[usage.evidence] })).toHaveCount(1);
      await expect(sheet).toContainText(usage.meaning);
    }
  }
  await expect(sheet).toContainText(teaAgain.why);
  await verifySurface();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
