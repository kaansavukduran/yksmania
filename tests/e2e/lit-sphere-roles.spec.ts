import { expect, test } from "@playwright/test";
import { litSphereExample, litSphereSolutionTitle, litSphereTitle } from "../../src/learning/mebiLitSphere";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the illuminated half of a sphere and checks the visible disc offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=golge-yari-golge"],
    [".cheat-section", "cheatsheets?topic=detail-132"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${litSphereTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const slider = figure.getByRole("slider", { name: /Işık ve bakış arasındaki açı/ });
    await expect(drawing.getByText("Aydınlık: %50", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("aydinlik-yari-disk-320.png"));
    await slider.press("ArrowLeft");
    await slider.press("ArrowLeft");
    await expect(drawing.getByText("Aydınlık: %75", { exact: true })).toBeVisible();
    await slider.press("Home");
    await expect(drawing.getByText("Aydınlık: %100", { exact: true })).toBeVisible();
    await slider.press("End");
    await expect(drawing.getByText("Aydınlık: %0", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    if (surface === ".cheat-section") {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: litSphereExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      await expect(solution.locator(`figure[data-section-figure="${litSphereSolutionTitle}"]`).getByRole("img").getByText("Aydınlık: %50", { exact: true })).toBeVisible();
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
