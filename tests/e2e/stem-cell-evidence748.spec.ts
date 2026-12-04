import { expect, test } from "@playwright/test";
import { dnaProfileTitle, stemCellPotentialTitle } from "../../src/learning/stemCellEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares stem cell lineages and reads sample DNA band roles offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=ayt-biyoteknoloji"],
    [".cheat-section", "cheatsheets?topic=detail-333"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = (title: string) => page.locator(`${surface} figure[data-section-figure="${title}"]`);
    const bands = figure(dnaProfileTitle);
    await expect(bands.getByRole("img", { name: /iki örnek şeridinde ikişer bant/ })).toBeVisible();
    await expect(bands.getByText(/işaretler göreli konumu okumaya yardım eder/)).toBeVisible();
    const stem = figure(stemCellPotentialTitle);
    const next = stem.getByRole("button", { name: "İleri", exact: true });
    await expect(stem.getByText(/üç embriyonik tabakayla ilişkili/)).toBeVisible();
    await expect(stem.getByText("epiteli", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, stem.getByRole("img"), info.outputPath("embryonic-cell-lineages.png"));
    await next.press("Enter");
    await expect(stem.getByText("Alyuvar", { exact: true })).toBeVisible();
    await expect(stem.getByText("Megakaryosit", { exact: true })).toBeVisible();
    await expect(stem.getByText(/Trombositler megakaryositlerden ayrılan parçalardır/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, stem.getByRole("img"), info.outputPath("blood-cell-lineages.png"));
    await next.press("Enter");
    await expect(stem.getByText("Emilim", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, stem.getByRole("img"), info.outputPath("adult-cell-lineages.png"));
    await expect(stem.getByText("Alyuvar", { exact: true })).toHaveCount(0);
    const section = page.locator(surface).filter({
      has: page.getByRole("heading", { name: stemCellPotentialTitle, exact: true }),
    });
    await expect(section.getByRole("columnheader", { name: "Kanıtı nasıl okumalı?" })).toBeVisible();
    await expect(section.getByRole("rowheader", { name: "Kordon kanı", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
