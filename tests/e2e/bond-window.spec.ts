import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { bondWindowTitle } from "../../src/learning/bondWindow";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("follows each molecular connection and matches its building blocks offline on a narrow screen", async ({ page, context }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=karbohidratlar");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: bondWindowTitle, exact: true }).press("Enter");
  const figure = page.locator(".bond-window");
  const status = figure.getByRole("status");
  async function choose(name: string) {
    const button = figure.getByRole("button", { name, exact: true });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  }
  async function layout() {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect(await page.evaluate(svgLayoutAudit, { scope: ".bond-window" })).toMatchObject({ issues: [] });
  }
  await choose("Amino asitler");
  await expect(status).toContainText("Aynı halka zincir boyunca tekrarlanır");
  const cases = [
    { letter: "A", units: 3, block: "Glikoz birimleri", evidence: "Karbonhidrat · Amiloz parçası" },
    { letter: "B", units: 4, block: "Bir gliserol ve üç yağ asidi", evidence: "Lipit · Trigliserit" },
    { letter: "C", units: 3, block: "Amino asitler", evidence: "Protein · Bir proteinin zincir parçası" },
  ];
  for (const specimen of cases) {
    await choose("Kart " + specimen.letter);
    await choose("Yapı taşlarını izle");
    await expect(figure.locator("[data-unit-outline]")).toHaveCount(specimen.units);
    await layout();
    await choose("Bağları izle");
    await expect(figure.locator("[data-unit-outline]")).toHaveCount(0);
    await expect(figure.getByRole("img")).toHaveAccessibleName(new RegExp("Kart " + specimen.letter));
    await choose(specimen.block);
    await expect(status).toContainText(specimen.evidence);
    await layout();
  }
  const axe = await new AxeBuilder({ page }).include(".bond-window").analyze();
  expect(axe.violations.filter(v => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  await page.goto("./#/cheatsheets?topic=detail-5");
  await expect(page.locator(".cheat-section .bond-window")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img")).toHaveCount(3);
  await expect(figure.getByRole("button")).toHaveCount(0);
  await expect(figure).toContainText("Peptit bağı");
  await layout();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
