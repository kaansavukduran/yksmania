import { expect, test } from "@playwright/test";
import { carbonTracerTitle, girdlingExampleFigures, girdlingExperimentTitle, girdlingStates, traceStates, tracerExampleFigures } from "../../src/learning/phloemTeachingExperiments";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows girdling effects, marked carbon and two worked examples offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-madde-tasinmasi", ".guide-section"],
    ["cheatsheets?topic=detail-349", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, steps, file] of [[girdlingExperimentTitle, girdlingStates, "halka"], [carbonTracerTitle, traceStates, "karbon"]] as const) {
      const figure = page.locator(`${surface} figure[data-section-figure="${title}"]`);
      const svg = figure.getByRole("img");
      for (const [index, step] of steps.entries()) {
        await expect(figure.getByText(step.detail, { exact: true })).toBeVisible();
        if (surface === ".guide-section" && [0, steps.length - 1].includes(index)) {
          await captureStudyDiagram(page, svg, info.outputPath(`${file}-${index}-320.png`));
        }
        if (index < steps.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      }
    }
    for (const [title, frames] of [
      ["Halka çıkarılan bitki neden hemen solmadı?", girdlingExampleFigures],
      ["Kökteki nişastaya hangi karbon ulaştı?", tracerExampleFigures],
    ] as const) {
      const example = page.locator(".worked-example").filter({ has: page.getByText(title, { exact: true }) });
      await example.locator("summary").first().press("Enter");
      if (surface === ".guide-section") {
        await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      } else {
        await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
      }
      await expect(example.locator("figure[data-section-figure]")).toHaveCount(3);
      for (const frame of frames) {
        const figure = example.locator(`figure[data-section-figure="${frame.title}"]`);
        const picture = figure.getByRole("img");
        await expect(picture).toBeVisible();
        await expect(picture).toHaveAccessibleName(new RegExp(frame.alt));
        await expect(figure.getByRole("button", { name: "İleri", exact: true })).toHaveCount(0);
      }
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
