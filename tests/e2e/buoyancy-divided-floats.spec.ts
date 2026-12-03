import { expect, test } from "@playwright/test";
import { dividedFloatsFigures } from "../../src/learning/buoyancyDividedFloatsQuestion";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("keeps the block drawing in the question and reveals only saved help offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "sivilarin-kaldirma-kuvveti", search: "Kaldırma kuvveti", title: "Sıvılarda kaldırma kuvveti: yer değiştiren hacmi izle" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  for (let i = 0; i < 11; i++) {
    await page.locator(".answer-options .answer").first().click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const shownFigure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const given = shownFigure(dividedFloatsFigures.figure.title);
  const hint = shownFigure(dividedFloatsFigures.hintFigure.title);
  const solution = dividedFloatsFigures.stepFigures.map(({ title }) => shownFigure(title));
  await expect(given.getByRole("img")).toHaveAccessibleDescription(/dört eş hacimli bölmesinden üçü/);
  await expect(given.locator("svg text")).toHaveText(["P", "R", "S"]);
  expect(await given.locator("svg").evaluate((element) => {
    const svg = element as unknown as SVGSVGElement;
    const frame = svg.viewBox.baseVal;
    return [...svg.querySelectorAll("text")].every((label) => {
      const box = label.getBBox();
      return box.x >= frame.x && box.x + box.width <= frame.x + frame.width &&
        box.y >= frame.y && box.y + box.height <= frame.y + frame.height;
    });
  })).toBe(true);
  await expect(hint).toHaveCount(0);
  for (const step of solution) await expect(step).toHaveCount(0);
  const before = await storage(page);

  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint.getByRole("math")).toBeVisible();
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  for (const level of [3, 4, 5]) {
    await expect(solution[level - 3]).toHaveCount(0);
    await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
    await expect(solution[level - 3]).toBeVisible();
  }
  await expect(solution[2].getByRole("row", { name: "S 3/6" })).toBeVisible();
  expect(learning({ ...await storage(page), draft: before.draft })).toEqual(learning(before));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.reload();
  await expect(solution[2].getByRole("table")).toBeVisible();
  await given.getByRole("img").screenshot({ path: info.outputPath("divided-floats-stem.png") });
});
