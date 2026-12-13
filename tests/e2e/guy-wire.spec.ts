import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { guyWireTitle } from "../../src/learning/guyWire";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Direğin iki dar açısını ve üç ölçekte oranları çevrimdışı karşılaştır", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=tyt-geo-trigonometrik-oranlar-040");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: guyWireTitle, exact: true }).press("Enter");
  const figure = page.locator(".guy-wire");
  const press = (name: string) => figure.getByRole("button", { name, exact: true }).press("Enter");
  const layout = async () => {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect((await page.evaluate(svgLayoutAudit, { scope: ".guy-wire" })).issues).toEqual([]);
  };
  const ratios = figure.locator("tbody td:last-child");
  for (const angle of ["A", "C"]) {
    await press(angle + " açısı");
    await expect(figure.getByRole("table")).toHaveCount(0);
    await press("AC");
    await expect(figure.getByRole("status")).toContainText("Bu kenar hipotenüs.");
    await press(angle === "A" ? "AB" : "BC");
    await expect(figure.getByRole("status")).toContainText("komşu dik kenar.");
    await expect(figure.getByRole("table")).toHaveCount(0);
    await press(angle === "A" ? "BC" : "AB");
    for (const k of [2, 3, 4]) {
      await press(3*k + " m");
      await expect(ratios).toHaveText(angle === "A" ? ["3/5", "4/5", "3/4", "4/3"] : ["4/5", "3/5", "4/3", "3/4"]);
      await expect(figure.getByRole("img")).toHaveAccessibleName(new RegExp("gergin halat AC " + 5*k + " m"));
      const lengths = await figure.locator("[data-edge]").evaluateAll(lines =>
        lines.map(line => (line as SVGLineElement).getTotalLength()));
      expect(lengths).toEqual([4*k*15, 3*k*15, 5*k*15]);
      await layout();
    }
  }
  const axe = await new AxeBuilder({ page }).include(".guy-wire").analyze();
  expect(axe.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-trigonometrik-oranlar-040");
  await expect(figure.getByRole("table")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("table")).toHaveCount(2);
  await expect(figure.getByRole("img")).toHaveCount(2);
  await expect(figure.getByRole("button")).toHaveCount(0);
  await layout();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
