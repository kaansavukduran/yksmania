import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { appleLabelTitle } from "../../src/learning/appleLabel";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("matches ingredient labels to comparative evidence offline on a phone and reads the worked samples", async ({ page, context }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=polimer-gida-ilac-yag");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: appleLabelTitle, exact: true }).press("Enter");
  const figure = page.locator(".apple-label");
  const status = figure.getByRole("status");
  async function choose(name: string) {
    const button = figure.getByRole("button", { name, exact: true });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  async function audit() {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect(await page.evaluate(svgLayoutAudit, { scope: ".apple-label" })).toMatchObject({ issues: [] });
    const report = await new AxeBuilder({ page }).include(".apple-label").analyze();
    expect(report.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  }
  await choose("Asitliği ayarlamak");
  await expect(status).toContainText("yayılma çapını izle");
  await choose("Jel yapısı oluşturmak");
  await expect(status).toContainText("E 440 · Jelleştirici");
  await choose("Sitrik asit · E 330");
  await expect(status).toContainText("İki gözlemi karşılaştır");
  await expect(figure.getByRole("img", { name: /Bileşen eklenmedi. pH 3,8/ })).toBeVisible();
  await choose("Asitliği ayarlamak");
  await expect(status).toContainText("E 330 · Asitlik düzenleyici");
  await audit();
  await choose("Askorbik asit · E 300");
  await expect(figure.getByRole("img", { name: /Bileşen eklendi. Esmerleşen bölge: 2 \/ 8/ })).toBeVisible();
  await choose("Oksidatif esmerleşmeyi geciktirmek");
  await expect(status).toContainText("E 300 · Antioksidan");
  await page.goto("./#/cheatsheets?topic=detail-193");
  await expect(page.locator(".cheat-section .apple-label")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img")).toHaveCount(6);
  await expect(figure.getByRole("button")).toHaveCount(0);
  await expect(figure).toContainText("E 300 · Antioksidan");
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
