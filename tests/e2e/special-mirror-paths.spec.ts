import { expect, test } from "@playwright/test";
import { specialMirrorExample, specialMirrorPaths, specialMirrorSolutionTitle, specialMirrorTitle } from "../../src/learning/mebiSpecialMirrorPaths";
import { svgLayoutAudit } from "./helpers/svgAudit";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("follows the ten spherical mirror ray paths at their actual point of contact", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=kuresel-aynalar"],
    [".cheat-section", "cheatsheets?topic=detail-134"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${specialMirrorTitle}"]`;
    const figure = page.locator(scope);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    for (const [i, path] of specialMirrorPaths.entries()) {
      if (i) await next.press("Enter");
      const status = figure.getByRole("group", { name: "Şekil adımları" });
      await expect(status.getByText(`${i + 1}/10 · ${path.label}`, { exact: true })).toBeVisible();
      await expect(figure.getByRole("img").getByText(i < 6 ? "Çukur ayna" : "Tümsek ayna", { exact: true })).toBeVisible();
      if (i === 3) {
        await expect(figure.getByRole("listitem").filter({ hasText: "45°" })).toBeVisible();
        if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("tepe-normali-320.png"));
      }
    }
    await expect(next).toBeDisabled();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: specialMirrorExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${specialMirrorSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("r = i = 45°");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
