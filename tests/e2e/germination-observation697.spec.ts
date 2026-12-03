import { expect, test } from "@playwright/test";
import { germinationComparisonTitle, germinationExamples, maizeLeavesTitle, maizeSheathTitle, navyBeanSeriesTitle, peaFourteenDaysTitle, peaSevenDaysTitle } from "../../src/learning/germinationObservation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares three germinating seedlings and five credited observations offline", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [route, surface] of [
    ["lesson?id=bitkilerde-dollenme-cimlenme", ".guide-section"],
    ["cheatsheets?topic=detail-356", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const model = page.locator(`${surface} figure[data-section-figure="${germinationComparisonTitle}"]`);
    const svg = model.getByRole("img");
    for (const [stage, entry] of germinationExamples.entries()) {
      await expect(svg.getByText(entry.storage, { exact: true })).toBeVisible();
      await expect(model.getByText(entry.detail, { exact: true })).toBeVisible();
      if (surface === ".guide-section") await captureStudyDiagram(page, svg, info.outputPath(`cimlenme-${stage}-320.png`));
      if (stage < germinationExamples.length - 1) await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    }
    const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: germinationComparisonTitle, exact: true }) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(3);
    for (const [title, width, alt] of [
      [navyBeanSeriesTitle, 1050, /yükselen çenekler/], [maizeSheathTitle, 1050, /tek mısır sürgün kını/],
      [maizeLeavesTitle, 1003, /açılmış yeşil yapraklar/], [peaSevenDaysTitle, 607, /yan kökler/], [peaFourteenDaysTitle, 376, /dallanmış yan kökler/],
    ] as const) {
      const open = page.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      const thumb = open.getByRole("img");
      await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(width);
      await expect(thumb).toHaveAccessibleName(alt);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
