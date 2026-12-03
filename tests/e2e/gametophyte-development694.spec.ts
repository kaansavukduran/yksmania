import { expect, test } from "@playwright/test";
import { embryoDevelopment, embryoDevelopmentTitle, pollenDevelopment, pollenDevelopmentTitle } from "../../src/learning/gametophyteDevelopment";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("counts gametophyte cells and nuclei with two offline models", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=cicek-yapisi-ureme", ".guide-section"],
    ["cheatsheets?topic=detail-354", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, steps, file] of [[pollenDevelopmentTitle, pollenDevelopment, "polen"], [embryoDevelopmentTitle, embryoDevelopment, "kese"]] as const) {
      const figure = page.locator(`${surface} figure[data-section-figure="${title}"]`);
      const svg = figure.getByRole("img");
      for (const [index, step] of steps.entries()) {
        await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
        if (surface === ".guide-section" && [0, steps.length - 1].includes(index)) {
          await captureStudyDiagram(page, svg, info.outputPath(`${file}-${index}-320.png`));
        }
        if (index < steps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      }
      if (title === embryoDevelopmentTitle) {
        await expect(figure.getByText("7 hücre, 8 çekirdek.", { exact: true })).toBeVisible();
        await expect(svg.getByText("2 polar çekirdek", { exact: true })).toBeVisible();
      } else {
        await expect(svg.getByText("Generatif hücre", { exact: true })).toBeVisible();
      }
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
