import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { needleWalkTitle } from "../../src/learning/needleWalk";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Pusulayı iki alan çizgisinde gezdirip çevrimdışı orta hizayı karşılaştır", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=miknatislar-ve-manyetik-alan");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: needleWalkTitle, exact: true }).press("Enter");
  const figure = page.locator(".needle-walk");
  const status = figure.getByRole("status");
  const range = figure.getByRole("slider", { name: "Pusula durağı", exact: true });
  const svg = figure.getByRole("img");
  const layout = async () => {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect((await page.evaluate(svgLayoutAudit, { scope: ".needle-walk" })).issues).toEqual([]);
  };
  for (const side of ["Sağ taraf", "Sol taraf"]) {
    await figure.getByRole("button", { name: side, exact: true }).press("Enter");
    await range.press("Home");
    for (let i = 1; i <= 7; i++) {
      if (i > 1) await range.press("ArrowRight");
      await expect(status).toContainText(i + ". durak · " + side.toLocaleLowerCase("tr"));
      const [dx, dy] = await svg.locator('[data-tip="N"]').evaluate(el => {
        const tip = (el as SVGPolygonElement).points.getItem(0);
        return [tip.x, tip.y];
      });
      expect(Math.sign(dx)).toBe(Math.sign(4-i) * (side === "Sağ taraf" ? 1 : -1) || 0);
      expect(Math.sign(dy)).toBe(i === 1 || i === 7 ? -1 : 1);
      if (i === 4) await expect(status).toContainText("tam aşağı");
      await layout();
    }
  }
  await svg.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const box = (await svg.boundingBox())!;
  await page.mouse.click(box.x + box.width * 334/380, box.y + box.height/2);
  await expect(range).toHaveValue("4");
  await expect(status).toContainText("4. durak · sağ taraf");
  const axe = await new AxeBuilder({ page }).include(".needle-walk").analyze();
  expect(axe.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  await page.goto("./#/cheatsheets?topic=detail-124");
  await expect(svg).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(svg).toHaveCount(2);
  await expect(figure.locator(".needle-sample")).toContainText(["4. durak · sağ taraf", "4. durak · sol taraf"]);
  await expect(figure.locator("input, button")).toHaveCount(0);
  await layout();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
