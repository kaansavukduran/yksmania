import { expect, test } from "@playwright/test";
import { airwayRouteTitle, lungBranchingTitle, sleepBreathingTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the air route and views both credited images offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=solunum-organlar"],
    [".cheat-section", "cheatsheets?topic=detail-316"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${airwayRouteTitle}"]`;
    const figure = page.locator(scope);
    const svg = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [i, labels] of [["Burun", "Yutak"], ["Gırtlak", "Soluk borusu"], ["Sağ akciğer", "Sol akciğer", "Bronşlar"], ["Diyafram"]].entries()) {
      if (i > 0) await next.press("Enter");
      for (const label of labels) await expect(svg.getByText(label, { exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
      if (i === 2 && surface === ".guide-section")
        await captureStudyDiagram(page, svg, info.outputPath("iki-akcigere-320.png"));
    }
    await expect(next).toBeDisabled();
    for (const [title, dimensions, credit] of [
      [sleepBreathingTitle, [4340, 2808], /NASA · STS085-327-026/],
      [lungBranchingTitle, [1238, 1645], /NIAID · Ryan Kissinger/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const img = section.getByRole("img");
      await expect(img).toBeVisible();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight])).toEqual(dimensions);
      await expect(section.getByRole("link", { name: credit })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
