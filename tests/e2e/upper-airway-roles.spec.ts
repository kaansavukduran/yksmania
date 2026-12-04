import { expect, test } from "@playwright/test";
import { nasalConditioningTitle, vocalFoldTitle } from "../../src/learning/humanAirwayEvidence";
import { swallowingPassageTitle } from "../../src/learning/swallowingPassageEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares air conditioning, swallowing and voice in both offline readers", async ({ page, context }, info) => {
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
    const nose = page.locator(surface).filter({ has: page.getByRole("heading", { name: nasalConditioningTitle, exact: true }) }).getByRole("table");
    await expect(nose.getByRole("rowheader")).toHaveText(["Burun kılları", "Mukus", "Kılcal damarlar"]);
    const swallow = page.locator(`${surface} figure[data-section-figure="${swallowingPassageTitle}"]`);
    await expect(swallow.getByRole("img").getByText("Gırtlak kapağı", { exact: true })).toBeVisible();
    await swallow.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(swallow.getByText(/Lokma yemek borusuna yönelir/)).toBeVisible();
    const scope = `${surface} figure[data-section-figure="${vocalFoldTitle}"]`;
    const voice = page.locator(scope);
    const diagram = voice.getByRole("img");
    const shape = () => diagram.locator("path").evaluateAll((paths) => paths.map((path) => path.getAttribute("d")));
    await expect(voice.getByText(/ses kıvrımları aralanır/)).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    const open = await shape();
    expect(open.length).toBeGreaterThanOrEqual(3);
    await voice.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(voice.getByText(/hava kıvrımların titreşmesine/)).toBeVisible();
    expect(await shape()).not.toEqual(open);
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath("ses-kivrimlari-320.png"));
  }
  expect(learning(await storage(page))).toEqual(before);
});
