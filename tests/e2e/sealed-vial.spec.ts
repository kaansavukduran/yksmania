import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { sealedVialTitle } from "../../src/learning/sealedVial";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("counts atoms and molecules in the closed cell offline and compares the three worked drawings", async ({ page, context }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=kutle-korunumu-sabit-oran");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: sealedVialTitle, exact: true }).press("Enter");
  const figure = page.locator(".sealed-vial");
  const status = figure.getByRole("status");
  const next = figure.getByRole("button", { name: "Sıradakini işaretle" });
  async function choose(name: string) {
    const button = figure.getByRole("button", { name, exact: true });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  async function count(total: number, mark: string) {
    for (let i = 0; i < total; i++) await next.press("Enter");
    await expect(next).toBeDisabled();
    await expect(status).toContainText("Sayım tamamlandı.");
    await expect(figure.locator(`[data-count-mark="${mark}"]`)).toHaveCount(total);
    await expect(status).toContainText("Toplam 136 u");
  }
  async function audit() {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect(await page.evaluate(svgLayoutAudit, { scope: ".sealed-vial" })).toMatchObject({ issues: [] });
    const report = await new AxeBuilder({ page }).include(".sealed-vial").analyze();
    expect(report.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  }
  await count(4, "molecule");
  await choose("İki H₂O₂ ayrıştı");
  await expect(figure.getByRole("img")).toHaveAccessibleName(/2 H₂O₂, 2 H₂O ve 1 O₂/);
  await count(5, "molecule");
  await choose("O atomu");
  await count(8, "O");
  await figure.getByRole("button", { name: "Son işareti kaldır" }).press("Enter");
  await expect(status).toContainText("O atomu sayısı 7");
  await audit();
  await choose("Dört H₂O₂ ayrıştı");
  await choose("Molekül");
  await count(6, "molecule");
  await page.goto("./#/cheatsheets?topic=detail-168");
  await expect(page.locator(".cheat-section .sealed-vial")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img")).toHaveCount(3);
  await expect(figure.getByRole("img", { name: /0 H₂O₂, 4 H₂O ve 2 O₂/ })).toBeVisible();
  await expect(figure.getByRole("button")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
