import { expect, test } from "@playwright/test";
import { covalentNameSection220, covalentPrefixTitle, mebiCovalentNamesTitle } from "../../src/learning/depth220";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const metalTitle = "Elektron denizi modeli neyi temsil eder?";

test("reads the source naming tables and electron sea in both offline readers", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=kovalent-adlandirma-metalik-bag", ".guide-section"], ["./#/cheatsheets?topic=detail-157", ".cheat-section"]]) {
    await page.goto(route);
    const panel = (title: string) => page.locator(section).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
    const prefixes = panel(covalentPrefixTitle).getByRole("table");
    await expect(prefixes.getByRole("row")).toHaveCount(11);
    await expect(prefixes.getByRole("row").last()).toContainText("deka");
    const names = panel(mebiCovalentNamesTitle);
    await expect(names.getByRole("row")).toHaveCount(4);
    await expect(names.getByRole("row").filter({ hasText: "NBr₃" })).toContainText("azot tribromür");
    await expect(names).toContainText("P₄O₆");

    const drawingSelector = `${section} figure[data-section-figure="${covalentNameSection220.title}"]`;
    const drawing = page.locator(drawingSelector);
    const next = drawing.getByRole("button", { name: "İleri", exact: true });
    for (let index = 0; index < 10; index++) await next.press("Enter");
    await expect(drawing).toContainText("NBr₃: 1 N + 3 Br = 4 atom");
    await expect(drawing.locator("svg").getByText("Br", { exact: true })).toHaveCount(3);
    await expect(next).toBeDisabled();

    const metal = page.locator(`${section} figure[data-section-figure="${metalTitle}"]`);
    const time = metal.getByRole("slider", { name: /^Zaman/ });
    const sketch = await metal.locator("svg").innerHTML();
    await time.press("End");
    await expect(time).toHaveValue("3");
    expect(await metal.locator("svg").innerHTML()).not.toBe(sketch);
    expect(await page.evaluate(svgLayoutAudit, { scope: drawingSelector, figuresOnly: true })).toMatchObject({ issues: [] });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(learning(await storage(page))).toEqual(before);
});
