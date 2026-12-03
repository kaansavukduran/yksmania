import { expect, test } from "@playwright/test";
import {
  lightRecordTitle,
  lightSetupsTitle,
  lightTreatments,
  rootGravityTitle,
  wentRecordTitle,
  wentSetupsTitle,
  wentTreatments,
} from "../../src/learning/coleoptileEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares seven light treatments, six dark treatments and the gravity direction offline", async ({ page, context }, info) => {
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

    for (const [title, records, file] of [[lightSetupsTitle, lightTreatments, "koleoptil"], [wentSetupsTitle, wentTreatments, "went"]] as const) {
      const figure = page.locator(`${surface} figure[data-section-figure="${title}"]`);
      const next = figure.getByRole("button", { name: "İleri", exact: true });
      for (const [index, record] of records.entries()) {
        await expect(figure.getByText(record.finding, { exact: true })).toBeVisible();
        if ([2, 4, records.length - 1].includes(index) && surface === ".guide-section") {
          await captureStudyDiagram(page, figure.locator("svg"), info.outputPath(`${file}-${index}-320.png`));
        }
        if (index < records.length - 1) await next.press("Enter");
      }
      await expect(next).toBeDisabled();
    }

    const gravity = page.locator(`${surface} figure[data-section-figure="${rootGravityTitle}"]`);
    await expect(gravity.getByText(/Henüz bir büyüme yanıtı gösterilmez/)).toBeVisible();
    await gravity.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(gravity.getByText(/negatif gravitropizma gösterir/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, gravity.locator("svg"), info.outputPath("yercekimi-320.png"));

    for (const [title, rowCount, rowLabel, cellLabel] of [
      [lightRecordTitle, 8, "Alt bölüm kapalı", "Var"],
      [wentRecordTitle, 7, "Sağda oksinli agar", "Sola"],
    ] as const) {
      const table = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) }).getByRole("table");
      await expect(table.getByRole("row")).toHaveCount(rowCount);
      const heading = page.getByRole("rowheader", { name: rowLabel, exact: true });
      const cell = table.getByRole("row").filter({ has: heading }).getByRole("cell", { name: cellLabel, exact: true });
      await expect(cell).toBeVisible();
      expect((await cell.getAttribute("headers"))?.split(" ")).toContain(await heading.getAttribute("id"));
    }
  }

  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
