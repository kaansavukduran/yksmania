import { expect, test } from "@playwright/test";
import {
  lymphReturnPaths,
  lymphReturnTitle,
} from "../../src/learning/lymphReturnEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces three lymph drainage routes to the same right atrium offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 870 });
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
    const scope = `${surface} figure[data-section-figure="${lymphReturnTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [index, path] of lymphReturnPaths.entries()) {
      if (index > 0) await next.press("Enter");
      for (const node of path.nodes)
        await expect(diagram.getByText(node, { exact: true })).toBeVisible();
      await expect(
        diagram.getByText("Peke sarnıcı", { exact: true }),
      ).toHaveCount(index === 0 ? 1 : 0);
      await expect(
        diagram.getByText("Sağ venöz köşe", { exact: true }),
      ).toHaveCount(index === 2 ? 1 : 0);
      expect(
        await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
      ).toMatchObject({ issues: [] });
      if (index === 0 && surface === ".guide-section")
        await captureStudyDiagram(
          page,
          diagram,
          info.outputPath("lenf-donus-bacak-320.png"),
        );
    }
    await expect(next).toBeDisabled();
  }
  expect(learning(await storage(page))).toEqual(before);
});
