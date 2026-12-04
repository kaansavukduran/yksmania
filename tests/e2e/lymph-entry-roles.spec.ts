import { expect, test } from "@playwright/test";
import { lymphEntryTitle } from "../../src/learning/lymphEntryEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows fluid entry and the separate collecting valve in both offline readers", async ({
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
    const scope = `${surface} figure[data-section-figure="${lymphEntryTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, label] of [
      "Geçit açık",
      "Geçit kapalı",
      "Tek yönlü iç kapak",
    ].entries()) {
      if (index > 0) await next.press("Enter");
      await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      expect(
        await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
      ).toMatchObject({ issues: [] });
      if (index === 0 && surface === ".guide-section")
        await captureStudyDiagram(
          page,
          diagram,
          info.outputPath("lenf-giris-320.png"),
        );
    }
    await expect(next).toBeDisabled();
    await expect(figure).toContainText("geri akımı sınırlar");
  }
  expect(learning(await storage(page))).toEqual(before);
});
