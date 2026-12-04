import { expect, test } from "@playwright/test";
import { antLoadTitle, heightObservationTitle, supportScaledSolutionTitle, supportScalingTitle } from "../../src/learning/mebiSupportScaling";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("scales two cubes and keeps their model distinct from observation in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=madde-ozkutle"],
    [".cheat-section", "cheatsheets?topic=detail-115"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const [title, width, height, observation] of [
      [antLoadTitle, 606, 768, /yaprak parçasını/],
      [heightObservationTitle, 960, 1206, /2009’daki etkinlikte/],
    ] as const) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate(el => [(el as HTMLImageElement).naturalWidth, (el as HTMLImageElement).naturalHeight])).toEqual([width, height]);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("img")).toHaveAccessibleName(observation);
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const scope = `${surface} figure[data-section-figure="${supportScalingTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("listitem").filter({ hasText: "kesit alanı X’in 4 katı, hacmi ve ağırlığı 8 katı" })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "kesit/hacim oranı X’in 0,5 katı" })).toBeVisible();
    await figure.getByRole("slider", { name: /Kenar oranı/ }).press("End");
    await expect(figure.getByRole("img").getByText("Kenar 3a", { exact: true })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "kesit alanı X’in 9 katı, hacmi ve ağırlığı 27 katı" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "X ve Y küpleri kendi ağırlıklarını taşır" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${supportScaledSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Kenar 2a", { exact: true })).toBeVisible();
    await expect(example.getByText(/4\/8 = 1\/2/)).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("x-y-kup-kesit.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
