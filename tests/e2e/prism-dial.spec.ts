import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { prismDialTitle } from "../../src/learning/prismDial";
import { xp } from "../../src/domain/scheduler";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("turns the prism offline on a narrow screen and reads the right-face rays on the worked sheet", async ({ page, context }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=prizmalar-renkler");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: prismDialTitle, exact: true }).press("Enter");
  const figure = page.locator(".prism-dial");
  const range = figure.getByRole("slider", { name: "Tablanın dönüş açısı" });
  const image = figure.getByRole("img");
  await expect(image).toHaveAccessibleName(/Kırmızı.*58,5°.*Mor.*62,9°/);
  await range.press("End");
  await expect(image).toHaveAccessibleName(/Kırmızı. Sağ yüzde tam yansıma.*Mor. Sağ yüzde tam yansıma/);
  for (let i = 0; i < 5; i++) await range.press("ArrowLeft");
  await expect(range).toHaveValue("0");
  await expect(image).toHaveAccessibleName(/Kırmızı.*77,1°.*Mor. Sağ yüzde tam yansıma/);
  const violet = figure.getByRole("button", { name: "Mor", exact: true });
  await violet.press("Enter");
  await expect(violet).toHaveAttribute("aria-pressed", "true");
  await expect(figure.locator('[data-ray="red"]')).toHaveCount(0);
  await expect(figure.getByRole("status")).toContainText("Sağ yüze geliş 41,1°, sınır 40,5°");
  await figure.locator("summary").press("Enter");
  await expect(figure.getByText(/İlk yüzde Snell yasası/)).toBeVisible();

  async function audit() {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const report = await new AxeBuilder({ page }).include(".prism-dial").analyze();
    expect(report.violations.filter(v => v.impact === "critical" || v.impact === "serious")).toEqual([]);
  }
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-137");
  await expect(page.locator(".cheat-section .prism-dial")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img", { name: /Kırmızı.*58,5°.*Mor.*62,9°/ })).toBeVisible();
  await expect(figure.getByRole("img", { name: /Kırmızı.*77,1°.*Mor. Sağ yüzde tam yansıma/ })).toBeVisible();
  await expect(figure.getByRole("slider")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
