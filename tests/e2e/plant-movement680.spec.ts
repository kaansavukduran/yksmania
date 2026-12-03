import { expect, test } from "@playwright/test";
import { grapeTendrilTitle, mirabilisEarlyTitle, mirabilisLateTitle, oakWoundTitle, rootStimuli, rootStimuliTitle } from "../../src/learning/plantMovementObservations";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares root directions and four observed plant movement images offline", async ({ page, context }, info) => {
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
    const figure = page.locator(`${surface} figure[data-section-figure="${rootStimuliTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, item] of rootStimuli.entries()) {
      await expect(figure.getByText(item.evidence, { exact: true })).toBeVisible();
      if (surface === ".guide-section") {
        await captureStudyDiagram(page, figure.locator("svg"), info.outputPath(`yonelim-${index}-320.png`));
      }
      if (index + 1 < rootStimuli.length) await next.press("Enter");
    }
    const table = page.locator(surface)
      .filter({ has: page.getByRole("heading", { name: rootStimuliTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(4);
    const heading = page.getByRole("rowheader", { name: "Yüksek tuz derişimi", exact: true });
    const cell = table.getByRole("row").filter({ has: heading }).getByRole("cell", { name: "Uyarandan uzağa", exact: true });
    await expect(cell).toBeVisible();
    expect((await cell.getAttribute("headers"))?.split(" ")).toContain(await heading.getAttribute("id"));

    for (const [title, name] of [[oakWoundTitle, "mese"], [grapeTendrilTitle, "asma"], [mirabilisEarlyTitle, "ilk"], [mirabilisLateTitle, "sonraki"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(900);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`${name}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
