import { expect, test } from "@playwright/test";
import { venousValveTitle } from "../../src/learning/circulationMechanismEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows normal and reversed venous flow and keeps blood-count concepts distinct offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=lenf-sistemi"],
    [".cheat-section", "cheatsheets?topic=detail-314"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${venousValveTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, label] of [
      "Kapak açık",
      "Kapak kapalı",
      "Geri kaçış",
    ].entries()) {
      if (index > 0) await next.press("Enter");
      await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      expect(
        await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
      ).toMatchObject({ issues: [] });
    }
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        diagram,
        info.outputPath("toplardamar-geri-kacis-320.png"),
      );
    await expect(next).toBeDisabled();
    await expect(
      page
        .locator(surface)
        .getByRole("row", { name: /Anemi .*Hemoglobin derişimi/ }),
    ).toBeVisible();
    await expect(
      page
        .locator(surface)
        .getByRole("row", { name: /Lösemi .*Akyuvar sayısı değişken/ }),
    ).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
