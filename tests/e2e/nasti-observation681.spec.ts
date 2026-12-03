import { expect, test } from "@playwright/test";
import { flytrapObservationTitle, mimosaObservationTitle, nastiComparisonTitle, tulipClosedTitle, tulipOpenTitle, tulipTemperatureStages, tulipThermonastyTitle } from "../../src/learning/nastiObservationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("reads the temperature trial and closes the four nastic movement photographs offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitkilerde-hareket", ".guide-section"],
    ["cheatsheets?topic=detail-352", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${tulipThermonastyTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, stage] of tulipTemperatureStages.entries()) {
      await expect(figure.getByText(stage.readout, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), info.outputPath(`lale-${index}-320.png`));
      if (index + 1 < tulipTemperatureStages.length) await next.press("Enter");
    }

    for (const [title, width, file] of [
      [tulipClosedTitle, 720, "lale-dar"], [tulipOpenTitle, 720, "lale-acik"],
      [mimosaObservationTitle, 640, "kustum"], [flytrapObservationTitle, 480, "bocekkapan"],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const opener = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => opener.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(width);
      await opener.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`${file}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(opener).toBeFocused();
    }

    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: nastiComparisonTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(5);
    const direction = page.getByRole("rowheader", { name: "Uyaranın yönü", exact: true });
    const cell = table.getByRole("row").filter({ has: direction }).getByRole("cell", { name: /yanıtın biçimi uyaranın hangi yönden/i });
    await expect(cell).toBeVisible();
    expect((await cell.getAttribute("headers"))?.split(" ")).toContain(await direction.getAttribute("id"));
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
