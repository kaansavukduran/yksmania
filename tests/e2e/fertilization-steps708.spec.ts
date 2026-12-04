import { expect, test } from "@playwright/test";
import { fertilizationSteps, fertilizationStepsTitle } from "../../src/learning/fertilizationSteps";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("distinguishes three boundaries and the two haploid contributions offline", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
    const figure = page.locator(`${surface} figure[data-section-figure="${fertilizationStepsTitle}"]`);
    const diagram = figure.getByRole("img");
    for (const [index, stage] of fertilizationSteps.entries()) {
      await expect(diagram.getByText("Zona pellusida", { exact: true })).toBeVisible();
      await expect(diagram.getByText("Oosit zarı", { exact: true })).toBeVisible();
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`layers-${index}-320.png`));
      if (index < fertilizationSteps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await expect(diagram.getByText("n + n → 2n", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(diagram.getByText("n + n → 2n", { exact: true })).toHaveCount(0);
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: fertilizationStepsTitle, exact: true }) });
    const row = section.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Kortikal granüller", exact: true }) });
    await expect(row.getByRole("cell", { name: "Oosit zarının altında", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
