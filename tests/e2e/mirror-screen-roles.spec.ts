import { expect, test } from "@playwright/test";
import { mirrorScreenExample, mirrorScreenSolutionTitle, mirrorScreenTitle } from "../../src/learning/mebiMirrorScreen";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("moves the screen through real and virtual mirror images offline", async ({ page, context }, info) => {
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
    const scope = `${surface} figure[data-section-figure="${mirrorScreenTitle}"]`;
    const figure = page.locator(scope);
    const readout = figure.getByRole("listitem");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const slider = figure.getByRole("slider", { name: /Perdenin aynaya uzaklığı/ });
    await expect(readout.filter({ hasText: "İzler arası uzaklık: 0 cm" })).toBeVisible();
    await next.press("Enter");
    await expect(readout.filter({ hasText: "Gerçek görüntü: aynanın önünde 7,5 cm" })).toBeVisible();
    await next.press("Enter");
    await expect(readout.filter({ hasText: "Gerçek görüntü: aynanın önünde 12 cm" })).toBeVisible();
    await next.press("Enter");
    await expect(readout.filter({ hasText: "Perdede iki ayrı iz var" })).toBeVisible();
    await slider.press("End");
    for (let i = 0; i < 8; i++) await slider.press("ArrowLeft");
    await expect(slider).toHaveValue("18");
    await expect(readout.filter({ hasText: "İzler arası uzaklık: 0 cm" })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("perdede-birlesen-isinlar-320.png"));
    await next.press("Enter");
    await expect(readout.filter({ hasText: "Işınlar paralel. Sonlu görüntü yok" })).toBeVisible();
    await slider.press("End");
    await expect(readout.filter({ hasText: "İzler arası uzaklık: 2 cm" })).toBeVisible();
    await next.press("Enter");
    await expect(readout.filter({ hasText: "Sanal görüntü: aynanın arkasında 6 cm" })).toBeVisible();
    await expect(readout.filter({ hasText: "Perdede iki ayrı iz var" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: mirrorScreenExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${mirrorScreenSolutionTitle}"]`).getByRole("img")).toBeVisible();
      await expect(solution).toContainText("18 cm");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
