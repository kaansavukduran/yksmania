import { expect, test } from "@playwright/test";
import { arteryNarrowingTitle } from "../../src/learning/circulationMechanismEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes plaque, an occluding clot, and organ effects in both readers offline", async ({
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
    const scope = `${surface} figure[data-section-figure="${arteryNarrowingTitle}"]`;
    const figure = page.locator(scope);
    const diagram = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(
      diagram.getByText("Duvardaki plak", { exact: true }),
    ).toHaveCount(0);
    await expect(
      diagram.getByText("Kan geçişi", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(
      diagram.getByText("Duvardaki plak", { exact: true }),
    ).toBeVisible();
    await expect(diagram.getByText("Pıhtı", { exact: true })).toHaveCount(0);
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });
    await next.press("Enter");
    await expect(diagram.getByText("Pıhtı", { exact: true })).toBeVisible();
    await expect(diagram.getByText("Kan geçişi", { exact: true })).toHaveCount(
      0,
    );
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        diagram,
        info.outputPath("arter-tikanma-320.png"),
      );
    await expect(
      page
        .locator(surface)
        .getByRole("row", { name: /Kalp krizi Koroner dolaşım/ }),
    ).toBeVisible();
    await expect(
      page
        .locator(surface)
        .getByRole("row", {
          name: /İnme Beyin dolaşımı.*Tıkanma ya da kanama/,
        }),
    ).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
