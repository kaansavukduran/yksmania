import { expect, test } from "@playwright/test";
import { nucleobaseStructureTitle } from "../../src/learning/nucleobaseStructureTeaching";
import { antiparallelTitle, doubleHelixTitle, nucleotideBuildTitle } from "../../src/learning/nucleotideEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads the bases, sugar and real bond count from both offline readers", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=nukleik-asitler-yapi", ".guide-section"],
    ["cheatsheets?topic=detail-328", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const attachedFigure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const bases = attachedFigure(nucleobaseStructureTitle);
    const nextBase = bases.getByRole("button", { name: "İleri", exact: true });
    await expect(bases.getByText("Adenin · 2 halka · DNA ve RNA.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, bases.getByRole("img"), info.outputPath("adenine-320.png"));
    for (let move = 0; move < 3; move++) await nextBase.press("Enter");
    await expect(bases.getByText("Timin · 1 halka · DNA.", { exact: true })).toBeVisible();
    await expect(bases.getByText(/Bu grup metildir/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, bases.getByRole("img"), info.outputPath("thymine-320.png"));
    await nextBase.press("Enter");
    await expect(bases.getByText("Urasil · 1 halka · RNA.", { exact: true })).toBeVisible();
    const building = attachedFigure(nucleotideBuildTitle);
    const nextBuild = building.getByRole("button", { name: "İleri", exact: true });
    for (let move = 0; move < 3; move++) await nextBuild.press("Enter");
    await expect(building.getByText(/OH varsa riboz.*H varsa deoksiriboz/)).toBeVisible();
    await expect(page.locator(surface).getByRole("cell", { name: /dTMP/ })).toBeVisible();
    await expect(attachedFigure(antiparallelTitle).getByRole("img")).toBeVisible();
    const helix = attachedFigure(doubleHelixTitle);
    const nextHelix = helix.getByRole("button", { name: "İleri", exact: true });
    await nextHelix.press("Enter");
    await nextHelix.press("Enter");
    await expect(helix.getByText("Bu parçada 3 A–T, 3 G–C çifti. Hidrojen bağı sayısı 2 × 3 + 3 × 3 = 15.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
