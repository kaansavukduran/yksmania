import { expect, test } from "@playwright/test";
import { clotFormationTitle } from "../../src/learning/bloodObservationEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("keeps platelet adhesion and fibrin formation in chronological steps in both offline readers", async ({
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
    [".guide-section", "lesson?id=dolasim-kan-doku"],
    [".cheat-section", "cheatsheets?topic=detail-313"],
  ]) {
    const scope = `${surface} figure[data-section-figure="${clotFormationTitle}"]`;
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const stageLabels = ["Kolajen", "Tıkaç", "Protrombin", "Fibrin ağı"];
    for (const [index, label] of stageLabels.entries()) {
      if (index > 0) await next.press("Enter");
      await expect(diagram.getByText(label, { exact: true })).toBeVisible();
      if (index < 3)
        await expect(
          diagram.getByText("Fibrin ağı", { exact: true }),
        ).toHaveCount(0);
      expect(
        await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
      ).toMatchObject({ issues: [] });
    }
    await expect(next).toBeDisabled();
    await expect(
      diagram.getByText("Fibrinojen", { exact: true }),
    ).toBeVisible();
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        diagram,
        info.outputPath("fibrin-agi-320.png"),
      );
  }
  expect(learning(await storage(page))).toEqual(before);
});
