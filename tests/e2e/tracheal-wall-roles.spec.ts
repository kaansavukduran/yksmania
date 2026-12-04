import { expect, test } from "@playwright/test";
import { trachealWallTitle, tracheaMicroscopyTitle } from "../../src/learning/humanAirwayEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the actual tracheal lining with the wall and mucus models offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${trachealWallTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    await expect(diagram.getByText("Düz kas", { exact: true })).toBeVisible();
    await expect(diagram.getByText("Kıkırdak", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("trake-kesiti-320.png"));
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(diagram.getByText("Mukus yutağa", { exact: true })).toBeVisible();
    await expect(diagram.getByText("Hava akciğere", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const tissue = page.locator(surface).filter({ has: page.getByRole("heading", { name: tracheaMicroscopyTitle, exact: true }) });
    await expect(tissue.getByRole("link", { name: "John.devos · İnsan soluk borusu mikrografı", exact: true })).toBeVisible();
    const img = tissue.getByRole("img");
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight])).toEqual([1114, 700]);
  }
  expect(learning(await storage(page))).toEqual(before);
});
