import { expect, test } from "@playwright/test";
import { weightLatitudeSolutionTitle, weightLatitudeTitle } from "../../src/learning/mebiWeightLatitude";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads a different weight for the same mass in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=newton"],
    [".cheat-section", "cheatsheets?topic=detail-117"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${weightLatitudeTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    await expect(graphic.getByText("39,12 N", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graphic.getByText("39,24 N", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(graphic.getByText("39,36 N", { exact: true })).toBeVisible();
    await expect(graphic.getByText("4 kg", { exact: true })).toBeVisible();
    await figure.getByRole("slider", { name: /Cismin kütlesi/ }).press("End");
    await expect(figure.getByRole("listitem")).toContainText("Kütle 6 kg. Dengede kuvvet okuması 59,04 N.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "4 kg kutu ekvatordan kutba giderse" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${weightLatitudeSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("39,36 N", { exact: true })).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("agirlik-kutup.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
