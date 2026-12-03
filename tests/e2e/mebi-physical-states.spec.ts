import { expect, test } from "@playwright/test";
import { particleStatesTitle } from "../../src/learning/mebiPhysicalStates";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves the four source particle diagrams and preserves the argon nuclei offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  for (const [route, section] of [["./#/lesson?id=maddenin-halleri", ".guide-section"], ["./#/cheatsheets?topic=detail-161", ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${particleStatesTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.locator("svg");
    await expect(figure).toContainText("Katı · 12 nötr argon atomu");
    const first = await svg.innerHTML();
    await figure.getByRole("slider", { name: /^Model zamanı/ }).press("End");
    expect(await svg.innerHTML()).not.toBe(first);
    await expect(figure.getByRole("button", { name: "Oynat", exact: true })).toHaveCount(0);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(figure).toContainText("Sıvı · 12 nötr argon atomu");
    await next.press("Enter");
    await expect(figure).toContainText("Gaz · 12 nötr argon atomu");
    await next.press("Enter");
    await expect(figure).toContainText("8 nötr Ar · 4 Ar⁺ · 4 serbest e⁻. Çekirdek sayısı 12, toplam yük 0.");
    await expect(svg.getByText("+", { exact: true })).toHaveCount(4);
    await expect(svg.getByText("−", { exact: true })).toHaveCount(4);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
