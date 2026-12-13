import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { specialRatioTitle } from "../../src/learning/specialRatio";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Sabit ölçekli tahtada gönyeyi büyüt ve üç açının oranını çevrimdışı oku", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=tyt-geo-dik-ucgen-031");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: specialRatioTitle, exact: true }).press("Enter");
  const figure = page.locator(".special-ratio");
  const press = (name: string) => figure.getByRole("button", { name, exact: true }).press("Enter");
  const current = figure.locator('tr[aria-current="true"]');
  const layout = async () => {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect((await page.evaluate(svgLayoutAudit, { scope: ".special-ratio" })).issues).toEqual([]);
  };
  for (const angle of [30, 45, 60]) {
    await press(angle + "°");
    for (const k of [2, 3, 4]) {
      await press(k + " cm");
      const opposite = k + (angle === 60 ? "√3" : "");
      const hypotenuse = angle === 45 ? k + "√2" : String(k * 2);
      const ratio = angle === 30 ? "1/2" : angle === 45 ? "√2/2" : "√3/2";
      await expect(current.getByRole("cell")).toHaveText([opposite, hypotenuse, ratio]);
      await expect(figure.getByRole("img")).toHaveAccessibleName(new RegExp("karşı kenar " + opposite + " cm"));
      const sides = await figure.locator("[data-side]").evaluateAll(lines =>
        lines.map(line => (line as SVGLineElement).getTotalLength()));
      expect(Math.min(sides[0], sides[1])).toBeCloseTo(30 * k, 3);
      expect(sides[1] / sides[2]).toBeCloseTo(Math.sin(angle*Math.PI/180), 5);
      await layout();
    }
  }
  await press("9");
  await expect(figure).toContainText("30° karşısındaki kısa kenar.");
  await press("9√3");
  await expect(figure).toContainText("Doğru. Karşı kenar");
  const axe = await new AxeBuilder({ page }).include(".special-ratio").analyze();
  expect(axe.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031");
  await expect(figure).toContainText("sin 60° = 4√3 ÷ 8 = √3/2");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure).toContainText("sin 30° = 4 ÷ 8 = 1/2");
  await expect(figure.getByRole("button")).toHaveCount(0);
  await layout();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
