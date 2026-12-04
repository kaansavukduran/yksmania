import { expect, test } from "@playwright/test";
import { placentalCirculationStages, placentalCirculationTitle, umbilicalVesselsTitle } from "../../src/learning/placentalCirculation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows both circulation paths and substance exchange offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [route, surface] of [
    ["lesson?id=ureme-embriyonik-gelisim", ".guide-section"],
    ["cheatsheets?topic=detail-325", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${placentalCirculationTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of placentalCirculationStages.entries()) {
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      await expect(diagram.getByText("Fetal villus", { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`placenta-${index}-320.png`));
      if (index < placentalCirculationStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(diagram.getByText("O₂, besin", { exact: true })).toBeVisible();
    const cord = page.locator(surface).filter({ has: page.getByRole("heading", { name: umbilicalVesselsTitle, exact: true }) });
    const artery = cord.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Göbek atardamarı", exact: true }) });
    await expect(artery.getByRole("cell", { name: "Fetüsten plasentaya", exact: true })).toBeVisible();
    const vein = cord.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Göbek toplardamarı", exact: true }) });
    await expect(vein.getByRole("cell", { name: "Plasentadan fetüse", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
