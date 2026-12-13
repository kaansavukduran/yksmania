import { svgLayoutAudit } from "./helpers/svgAudit";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { inputRuleTitle } from "../../src/learning/inputRule";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("Fonksiyon kuralını üç derste ve üç Kopya Kağıdı’nda çevrimdışı karşılaştır", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic] of [
    ["grafik-problemleri", "detail-220"],
    ["carpanlara-ayirma", "detail-221"],
    ["ayt-fonksiyonlar", "detail-463"],
  ]) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: inputRuleTitle, exact: true }).press("Enter");
    const figure = page.locator('.input-rule[data-mode="try"]');
    const status = figure.locator(".rule-explanation");
    const graph = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: "Girdi" });
    const marked = figure.locator('tbody [aria-current="true"]');
    const button = (name: string) => figure.getByRole("button", { name, exact: true }).press("Enter");
    const first = id === "carpanlara-ayirma" ? "(−1, 0)" : "(−1, −1)";
    await expect(status).toContainText(first);
    await button("g(x) = x² − 1");
    await expect(status).toContainText("x + 1 sıfır");
    await slider.press("ArrowRight");
    await expect(marked.getByRole("cell")).toHaveText("−1");
    await expect(status).toContainText("Nokta (0, −1)");
    await slider.press("ArrowRight");
    await expect(marked.getByRole("cell")).toHaveText("0");
    await expect(status).toContainText("x − 1 sıfır");
    await expect(graph.locator('circle[r="8"]')).toHaveAttribute("cx", "235");
    expect((await page.evaluate(svgLayoutAudit, { scope: ".input-rule", explore: false })).issues).toEqual([]);
    await button("f(x) = 2x + 1");
    await expect(marked.getByRole("cell")).toHaveText("3");
    await expect(graph).toHaveAccessibleName(/\(1, 3\)/);
    await expect(graph.locator('circle[r="8"]')).toHaveAttribute("cy", "98");
    expect((await page.evaluate(svgLayoutAudit, { scope: ".input-rule", explore: false })).issues).toEqual([]);
    const answer = figure.locator("fieldset").getByRole("status");
    await button("−2 → −8");
    await expect(answer).toContainText("kendisiyle çarp");
    await button("−2 → 0");
    await expect(answer).toContainText("Doğru.");
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const audit = await new AxeBuilder({ page }).include(".input-rule").analyze();
    expect(audit.violations.filter(issue => ["serious", "critical"].includes(issue.impact ?? ""))).toEqual([]);
    await page.goto("./#/cheatsheets?topic=" + topic);
    const solved = page.locator('.input-rule[data-mode="solved"]');
    await expect(solved).toContainText(first);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(solved).toContainText(first);
    await expect(solved.getByRole("table")).toHaveAccessibleName("Beş örnek girdi");
    await expect(solved.locator("input, button")).toHaveCount(0);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
