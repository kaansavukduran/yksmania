import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { dailyPhTitle } from "../../src/learning/mebiIndicatorReadings";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("Çevrimdışı pH şeridini skalayla eşleştir, tuz çözeltilerini karşılaştır", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=asit-baz-tuz-ozellikleri");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: dailyPhTitle, exact: true }).press("Enter");
  const figure = page.locator('.ph-paper[data-mode="try"]');
  const press = (name: string) => figure.getByRole("button", { name, exact:true }).press("Enter");
  const status = figure.locator(":scope > [role=status]");
  const sample = figure.getByRole("combobox", { name: "Sulu örnek" });
  await expect(figure.getByRole("img")).toHaveAccessibleName(/Şerit turuncu/);
  await press("5–6 · sarı");
  await expect(figure.locator("[data-ticks]")).toHaveAttribute("data-ticks", "5–6");
  await expect(figure.locator("[data-ph]")).toHaveCount(0);
  await expect(status).toContainText("Çerçeve sarı");
  await press("3–4 · turuncu");
  await expect(status).toContainText("pH 3");
  await expect(figure.locator("[data-ph]")).toHaveAttribute("data-ph", "3");
  await sample.press("ArrowDown");
  await expect(status).toBeEmpty();
  await expect(figure.locator("[data-swatch]")).toHaveAttribute("data-swatch", "kırmızı");
  await expect(figure.locator("[data-ticks], [data-ph]")).toHaveCount(0);
  for (const [label, button, kind] of [
    ["Amonyum klorür (NH₄Cl)", "5–6 · sarı", "asidik"],
    ["Sodyum klorür (NaCl)", "7 · yeşil", "nötr"],
    ["Sodyum asetat (CH₃COONa)", "8–10 · mavi", "bazik"],
  ]) {
    await sample.selectOption({ label });
    await press(button);
    await expect(status).toContainText("çözelti " + kind);
    await expect(figure.getByRole("button", { name:button, pressed:true })).toBeVisible();
  }
  await press("Evet");
  await expect(figure).toContainText("kaç ayrı çizgi");
  await press("Hayır");
  await expect(figure).toContainText("İkisi de mavi aralıkta");
  expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const audit = await new AxeBuilder({ page }).include(".ph-paper").analyze();
  expect(audit.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
  await page.goto("./#/cheatsheets?topic=detail-187");
  const solved = page.locator('.ph-paper[data-mode="solved"]');
  await expect(solved).toContainText("Etikette pH 5 yazıyor.");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(solved.locator("[data-ph]")).toHaveAttribute("data-ph","5");
  await expect(solved.locator("select, button")).toHaveCount(0);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
