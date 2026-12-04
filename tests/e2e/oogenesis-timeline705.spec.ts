import { expect, test } from "@playwright/test";
import { oogenesisStages, oogenesisTimelineTitle } from "../../src/learning/oogenesisTimeline";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("sees the two pauses and completed meiosis in the normal offline readers", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=ureme-gametogenez", ".guide-section"],
    ["cheatsheets?topic=detail-323", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(`${surface} figure[data-section-figure="${oogenesisTimelineTitle}"]`);
    const svg = figure.getByRole("img");
    for (const [index, stage] of oogenesisStages.entries()) {
      await expect(svg.getByText(stage.count, { exact: true })).toBeVisible();
      await expect(svg.getByText(stage.arrest, { exact: true })).toBeVisible();
      await expect(figure.getByText(stage.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`oosit-${index}-320.png`));
      if (index < oogenesisStages.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(svg.getByText("n, 1C", { exact: true })).toBeVisible();
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: oogenesisTimelineTitle, exact: true }) });
    const ovulation = section.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Yumurtlanan ikincil oosit", exact: true }) });
    await expect(ovulation.getByRole("cell", { name: "n, 2C", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
