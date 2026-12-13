import { expect, test, type Locator } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { boilingQuestion, phaseTraceTitle } from "../../src/learning/phaseTrace";
import { workshopLink } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("steps through heat and particle motion independently and reverses an electric field offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./" + workshopLink("maddenin-halleri", phaseTraceTitle));
  const scene = page.locator('.phase-trace[data-mode="lesson"]');
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const fit = async (area: Locator) => {
    expect(await area.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  };
  const water = scene.locator("[data-water]");
  const tracer = scene.locator("[data-tracer]");
  await expect(button("Saf su")).toHaveAttribute("aria-pressed", "true");
  await expect(button("Buz ve su")).toHaveAttribute("aria-pressed", "true");
  await expect(scene.locator("[data-temperature]")).toHaveCSS("transition-duration", "0s");
  await expect(water).toHaveCount(12);
  const surface = (el: Element) => {
    const style = getComputedStyle(el);
    return [style.backgroundColor, style.color, style.borderRadius, style.borderTopWidth];
  };
  const heatStyle = await button("Isı ver").evaluate(surface);
  expect(heatStyle).toEqual(await button("Isı çek").evaluate(surface));
  expect(heatStyle[2]).not.toBe("0px");
  await expect(scene).toContainText("0 °C · 9 buz · 3 sıvı");
  await press("Isı ver");
  await press("Isı ver");
  await expect(scene).toContainText("0 °C · 3 buz · 9 sıvı");
  await press("Buz");
  await expect(button("Isı çek")).toBeDisabled();
  for (const [name, kind] of [["Buz", "buz"], ["Sıvı", "sıvı"], ["Buhar", "gaz"]]) {
    await press(name);
    const x = await tracer.getAttribute("cx");
    await press("Hareketi ilerlet");
    expect(await tracer.getAttribute("cx")).not.toEqual(x);
    await expect(scene.locator('[data-water="' + kind + '"]')).toHaveCount(12);
  }
  await press("Su ve buhar");
  await expect(scene).toContainText("100 °C · 0 buz · 6 sıvı · 6 gaz");
  await press("Isı çek");
  await expect(scene).toContainText("100 °C · 0 buz · 9 sıvı · 3 gaz");
  await fit(scene);
  await press("Argon plazması");
  await expect(scene.locator("[data-charge]")).toHaveCount(16);
  await expect(scene.locator("[data-push]")).toHaveCount(8);
  await expect(scene).toContainText("Ar⁺ iyonuna sağa, serbest elektrona sola");
  await press("Sola");
  await expect(button("Sola")).toHaveAttribute("aria-pressed", "true");
  await expect(scene).toContainText("Ar⁺ iyonuna sola, serbest elektrona sağa");
  await expect(scene.locator('[data-species="ion"] [data-push]').first()).toHaveAttribute("data-push", "-1");
  await fit(scene);
  await press("Saf su");
  await expect(scene).toContainText("100 °C · 0 buz · 9 sıvı · 3 gaz");

  const feedback = scene.getByRole("status");
  const correct = boilingQuestion.options[boilingQuestion.correct];
  await press(boilingQuestion.options[2].text);
  await expect(feedback).toBeEmpty();
  await press("Yanıtı kontrol et");
  await expect(feedback).toContainText(boilingQuestion.options[2].why);
  await press(correct.text);
  await expect(feedback).toBeEmpty();
  await expect(scene).not.toContainText(correct.why);
  await press("Yanıtı kontrol et");
  await expect(feedback).toContainText(correct.why);
  await press(boilingQuestion.options[0].text);
  await expect(feedback).toBeEmpty();

  await page.goto("./#/cheatsheets?topic=detail-161");
  const sheet = page.locator('.cheat-section .phase-trace[data-mode="sheet"]');
  await expect(sheet.getByRole("img")).toHaveCount(3);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(3);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet).toContainText("9 buz · 3 sıvı");
  await expect(sheet).toContainText("3 buz · 9 sıvı");
  await expect(sheet).not.toContainText(correct.why);
  await fit(sheet);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
