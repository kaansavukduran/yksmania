import { expect, test, type Locator } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { livingPairsTitle, livingTraits, turtleQuestion } from "../../src/learning/livingPairs";
import { workshopLink } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("matches plant and snail evidence, revises a choice and reads both drawings offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./" + workshopLink("canli-ozellikleri", livingPairsTitle));
  const scene = page.locator('.living-pairs[data-mode="lesson"]');
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const fit = async (area: Locator) => {
    expect(await area.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  };
  const [response, growth, offspring] = livingTraits;
  const check = "Eşleşmeyi kontrol et";
  const feedback = scene.getByRole("status").first();
  await expect(button(response.name)).toHaveAttribute("aria-pressed", "true");
  await expect(button(check)).toBeDisabled();
  await expect(scene.locator('[data-folded="true"]')).toHaveCount(1);
  await expect(scene.locator("[data-after]")).toHaveCSS("animation-name", "none");
  await press(growth.snail);
  await expect(feedback).toBeEmpty();
  await press(check);
  await expect(feedback).toContainText(growth.difference);
  await press(response.snail);
  await expect(button(growth.snail)).toHaveAttribute("aria-pressed", "false");
  await expect(feedback).toBeEmpty();
  await expect(scene.locator('[data-withdrawn="true"]')).toHaveCount(1);
  await press(check);
  await expect(feedback).toContainText(response.sign);
  await fit(scene);

  for (const trait of [growth, offspring]) {
    await press(trait.name);
    await expect(button(trait.name)).toHaveAttribute("aria-pressed", "true");
    await expect(button(check)).toBeDisabled();
    await expect(feedback).toBeEmpty();
    await press(trait.snail);
    await expect(button(trait.snail)).toHaveAttribute("aria-pressed", "true");
    await expect(scene.locator("[data-after] [data-individual]")).toHaveCount(trait === offspring ? 4 : 2);
    await press(check);
    await expect(feedback).toContainText(trait.sign);
    await fit(scene);
  }
  const [wrong, right] = turtleQuestion.choices;
  const transfer = scene.locator(".living-transfer");
  await expect(transfer).not.toContainText(right.why);
  await press(wrong.label);
  await expect(transfer).toContainText(wrong.why);
  await press(right.label);
  await expect(transfer).not.toContainText(wrong.why);
  await expect(transfer).toContainText(right.why);
  await press(wrong.label);
  await expect(transfer).not.toContainText(right.why);
  await fit(scene);

  await page.goto("./#/cheatsheets?topic=detail-1");
  const sheet = page.locator('.cheat-section .living-pairs[data-mode="sheet"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet).toContainText(response.sign);
  await expect(sheet).not.toContainText(right.why);
  await fit(sheet);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
