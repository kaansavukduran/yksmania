import { expect, test } from "@playwright/test";
import {
  immuneBindingTitle,
  rhMarkerTitle,
} from "../../src/learning/bloodGroupEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates antibody binding and RhD in both offline readers", async ({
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
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const bindingScope = `${surface} figure[data-section-figure="${immuneBindingTitle}"]`;
    const binding = page.locator(bindingScope);
    await expect(
      binding.getByRole("img").getByText("A antijeni", { exact: true }),
    ).toHaveCount(2);
    await expect(binding).toContainText("alyuvarların kümelenmesine");
    expect(
      await page.evaluate(svgLayoutAudit, {
        scope: bindingScope,
        figuresOnly: true,
      }),
    ).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(
        page,
        binding.getByRole("img"),
        info.outputPath("anti-a-koprusu-320.png"),
      );
    await binding
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(
      binding.getByRole("img").getByText("B antijeni", { exact: true }),
    ).toHaveCount(2);
    await expect(binding).toContainText("arasında köprü oluşmaz");
    expect(
      await page.evaluate(svgLayoutAudit, {
        scope: bindingScope,
        figuresOnly: true,
      }),
    ).toMatchObject({ issues: [] });

    const rhScope = `${surface} figure[data-section-figure="${rhMarkerTitle}"]`;
    const rh = page.locator(rhScope);
    const diagram = rh.getByRole("img");
    await expect(
      diagram.getByText("A RhD pozitif", { exact: true }),
    ).toBeVisible();
    await expect(diagram.getByText("D", { exact: true })).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, {
        scope: rhScope,
        figuresOnly: true,
      }),
    ).toMatchObject({ issues: [] });
    await rh.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(
      diagram.getByText("A RhD negatif", { exact: true }),
    ).toBeVisible();
    await expect(diagram.getByText("A", { exact: true })).toBeVisible();
    await expect(diagram.getByText("D", { exact: true })).toHaveCount(0);
    expect(
      await page.evaluate(svgLayoutAudit, {
        scope: rhScope,
        figuresOnly: true,
      }),
    ).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
