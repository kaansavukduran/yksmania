import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const title = "Rutherford: çoğu geçer, azı güçlü sapar";

test("keeps the scattering charge, drawn traces and descriptions consistent offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=atom-modelleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-143", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${title}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    await expect(svg.getByText("Alfa · He²⁺", { exact: true })).toBeVisible();
    await expect(svg.locator("desc")).toContainText("8 örnek iz");
    await expect(svg.locator("desc")).toContainText("5 iz düz, 2 iz sapıyor, 1 iz geri dönüyor");
    await expect(figure).toContainText("Geçen: 5 · büyük sapan: 2 · geri dönen: 1");
    const slider = figure.getByRole("slider", { name: "Zaman", exact: true });
    await slider.press("Home");
    await expect(figure).toContainText("Geçen: 0 · büyük sapan: 0 · geri dönen: 0");
    await slider.press("End");
    await expect(figure).toContainText("Geçen: 5 · büyük sapan: 2 · geri dönen: 1");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
