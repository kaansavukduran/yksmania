import { expect, test } from "@playwright/test";
import { describeNight, mustardFlowersTitle, mustardSeedlingTitle, nightComparisonTitle, nightExamples, photoperiodTypesTitle, strawberryFlowersTitle, strawberryLeavesTitle } from "../../src/learning/photoperiodObservationEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares a 24-hour flowering model and real strawberry and mustard photographs offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-fotoperiyodizm", ".guide-section"],
    ["cheatsheets?topic=detail-353", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    const figure = page.locator(`${surface} figure[data-section-figure="${nightComparisonTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, scenario] of nightExamples.entries()) {
      const result = describeNight(scenario);
      await expect(figure.getByText(result.lengthText, { exact: true })).toBeVisible();
      await expect(figure.getByText(`Modelde çiçeklenme koşulu ${result.strawberry ? "çilek" : "hardal"} için sağlanıyor.`, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), info.outputPath(`gece-${index}-320.png`));
      if (index < nightExamples.length - 1) await next.press("Enter");
    }
    await expect(figure.getByText("Karanlık bölümler: 7 ve 6,5 saat.", { exact: true })).toBeVisible();

    for (const [title, file] of [
      [strawberryLeavesTitle, "cilek-yaprak"], [strawberryFlowersTitle, "cilek-cicek"],
      [mustardSeedlingTitle, "hardal-fide"], [mustardFlowersTitle, "hardal-cicek"],
    ]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(900);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`${file}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }

    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: photoperiodTypesTitle, exact: true }) }).getByRole("table");
    const neutral = page.getByRole("rowheader", { name: "Gün nötr", exact: true });
    const cell = table.getByRole("row").filter({ has: neutral }).getByRole("cell", { name: "Bazı domates çeşitleri", exact: true });
    await expect(cell).toBeVisible();
    expect((await cell.getAttribute("headers"))?.split(" ")).toContain(await neutral.getAttribute("id"));
  }
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
