import { expect, test } from "@playwright/test";
import { aboGroupObservationTitle } from "../../src/learning/bloodGroupEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows the same four ABO groups in an accessible table and interactive cell diagram offline", async ({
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
    const scope = `${surface} figure[data-section-figure="${aboGroupObservationTitle}"]`;
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const table = page
      .locator(surface)
      .getByRole("table")
      .filter({
        has: page.getByRole("columnheader", {
          name: "Alyuvar antijeni",
          exact: true,
        }),
      });
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const expectations = [
      ["A", "A", "Anti-B"],
      ["B", "B", "Anti-A"],
      ["AB", "A ve B", "Yok"],
      ["0", "Yok", "Anti-A ve Anti-B"],
    ];
    for (const [
      index,
      [group, antigens, antibodies],
    ] of expectations.entries()) {
      if (index > 0) await next.press("Enter");
      await expect(
        table.getByRole("row", {
          name: `${group} ${antigens} ${antibodies}`,
          exact: true,
        }),
      ).toBeVisible();
      await expect(diagram.getByText(antigens, { exact: true })).toBeVisible();
      await expect(
        diagram.getByText(antibodies, { exact: true }),
      ).toBeVisible();
      expect(
        await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
      ).toMatchObject({ issues: [] });
      if (index === 2 && surface === ".guide-section")
        await captureStudyDiagram(
          page,
          diagram,
          info.outputPath("ab-grubu-320.png"),
        );
    }
    await expect(next).toBeDisabled();
  }
  expect(learning(await storage(page))).toEqual(before);
});
