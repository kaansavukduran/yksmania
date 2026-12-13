import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { stripPulseTitle } from "../../src/learning/stripPulse";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("test a cut, advance both rhythms and reload the worked sheet offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=ebob-ekok");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: stripPulseTitle, exact: true }).press("Enter");
  const figure = page.locator(".strip-pulse");
  const use = (name: string) => figure.getByRole("button", { name, exact: true }).press("Enter");
  const strip = figure.locator(".strip-reading");
  const rhythm = figure.locator(".pulse-reading");
  const verify = async () => {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const audit = await new AxeBuilder({ page }).include(".strip-pulse").analyze();
    expect(audit.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
  };
  await expect(strip.getByRole("img")).toHaveAccessibleName(/9 cm = 4 × 2 cm \+ 1 cm/);
  await expect(strip.locator("[data-extra='1']")).toHaveCount(1);
  await strip.getByRole("slider", { name: "Parça boyu (cm)" }).press("ArrowLeft");
  await expect(strip.getByRole("status")).toContainText("Daha uzun bir ortak parça");
  await expect(strip.locator("[data-piece='1']")).toHaveCount(15);
  await use("En uzun ortak parçayı seç");
  await expect(strip.getByRole("status")).toContainText("EBOB 3 cm");
  await expect(strip.locator("[data-piece='3']")).toHaveCount(5);
  await expect(strip.locator("[data-extra]")).toHaveCount(0);

  await expect(rhythm.getByRole("status")).toContainText("0. saniyede birlikte başladılar.");
  for (const [time, who] of [[6, "A"], [9, "B"], [12, "A"]] as const) {
    await use("Sonraki vuruş");
    await expect(rhythm.getByRole("status")).toContainText(time + ". saniyede yalnız " + who);
    await expect(rhythm.locator('[data-pulse="' + time + '"]')).toHaveCount(1);
  }
  await use("Sonraki vuruş");
  await expect(rhythm.getByRole("status")).toContainText("Başlangıçtan sonraki ilk ortak vuruş 18. saniyede.");
  await expect(rhythm.locator("[data-pulse='18']")).toHaveCount(2);
  await expect(rhythm.getByRole("button", { name: "Sonraki vuruş" })).toBeDisabled();
  await use("Önceki vuruş");
  await expect(rhythm.locator("[data-pulse='18']")).toHaveCount(0);
  await figure.getByRole("slider", { name: "B sayısı" }).press("ArrowLeft");
  await expect(strip.locator("[data-extra='2']")).toHaveCount(1);
  await expect(rhythm.getByRole("status")).toContainText("0. saniyede birlikte başladılar.");
  await use("İki deneyi başa al");
  const transfer = figure.locator("fieldset").last().getByRole("status");
  await expect(transfer).toBeEmpty();
  await use("4 cm ve 12 sn");
  await expect(transfer).toContainText("ikinci aralık henüz bitmedi");
  await use("4 cm ve 24 sn");
  await expect(transfer).toContainText("Doğru.");
  await verify();

  await page.goto("./#/cheatsheets?topic=detail-201");
  await expect(figure.getByRole("img")).toHaveCount(3);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img")).toHaveCount(3);
  await expect(figure.locator("button, input")).toHaveCount(0);
  await expect(strip.first()).toContainText("Taralı uç artıyor");
  await expect(strip.last()).toContainText("EBOB 3 cm");
  await expect(rhythm).toContainText("Başlangıçtan sonraki ilk ortak vuruş 18. saniyede.");
  await verify();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
