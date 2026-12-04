import { expect, test } from "@playwright/test";
import { embryonicMembranes, embryonicMembranesTitle, gastrulationStages, gastrulationTitle } from "../../src/learning/gastrulationAndMembranes";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("opens human gastrulation and four separate membranes offline", async ({ page, context }, info) => {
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
    for (const [title, states, capture] of [
      [gastrulationTitle, gastrulationStages, "layers"],
      [embryonicMembranesTitle, embryonicMembranes, "membranes"],
    ] as const) {
      const figure = page.locator(`${surface} figure[data-section-figure="${title}"]`);
      const diagram = figure.getByRole("img");
      for (const [index, state] of states.entries()) {
        await expect(figure.getByText(state.detail, { exact: true })).toBeVisible();
        if (surface === ".guide-section") await captureStudyDiagram(page, diagram, info.outputPath(`${capture}-${index}-320.png`));
        if (index < states.length - 1) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      }
    }
    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: embryonicMembranesTitle, exact: true }) });
    await expect(section.getByRole("rowheader", { name: "Allantoyis", exact: true })).toBeVisible();
    await expect(section.getByRole("cell", { name: "Erken kan hücresi üretiminde görev alır.", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
