import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { hydrogenRulerTitle } from "../../src/learning/hydrogenRuler";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("compares bright and dark hydrogen lines offline on the mobile lesson and worked sheet", async ({ page, context }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=atom-modelleri");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: hydrogenRulerTitle, exact: true }).press("Enter");
  const figure = page.locator(".hydrogen-ruler");
  const status = figure.getByRole("status");
  const thumb = figure.getByRole("slider", { name: "Cetvelin merkezi" });
  async function choose(name: string) {
    const button = figure.getByRole("button", { name, exact: true });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  async function audit() {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect(await page.evaluate(svgLayoutAudit, { scope: ".hydrogen-ruler" })).toMatchObject({ issues: [] });
    const result = await new AxeBuilder({ page }).include(".hydrogen-ruler").analyze();
    expect(result.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  }
  await expect(status).toContainText("486,1 nm konumunda parlak çizgi");
  await expect(status).toContainText("yerini öngöremez");
  await choose("Bohr");
  await expect(status).toContainText("2 → 4");
  await choose("540 nm");
  await expect(status).toContainText("Sürekli zemin pencerede kesintisiz");
  await choose("656 nm");
  await expect(status).toContainText("2 → 3");
  await thumb.press("ArrowRight");
  await expect(status).toContainText("656,3 nm konumunda parlak çizgi");
  await thumb.press("ArrowRight");
  await expect(status).toContainText("Pencerede parlak çizgi yok");
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-143");
  await expect(page.locator(".cheat-section .hydrogen-ruler")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img", { name: /485–487 nm.*486,1 nm.*486,1 nm/ })).toBeVisible();
  await expect(figure.getByRole("img", { name: /539–541 nm.*parlak çizgi yok.*kesintisiz/ })).toBeVisible();
  await expect(figure.getByRole("button")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
