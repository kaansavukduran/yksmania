import { expect, test } from "@playwright/test";
import { fetalUltrasoundTitle } from "../../src/learning/earlyDevelopmentTimeline";
import { sonarEchoExample, sonarEchoTitle, sonarExampleFigure, ultrasoundEchoTitle } from "../../src/learning/mebiEchoApplications";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the outgoing and reflected sound and opens an actual ultrasound offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 880 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=ses-deprem-dalgalari"],
    [".cheat-section", "cheatsheets?topic=detail-130"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${sonarEchoTitle}"]`;
    const sonar = page.locator(scope);
    const diagram = sonar.getByRole("img");
    await expect(diagram.getByText("30 m derinlik · 40 ms toplam", { exact: true })).toBeVisible();
    await expect(sonar.getByText("Darbe 30 m giderek tabana ulaşıyor.", { exact: true })).toBeVisible();
    await sonar.getByRole("slider", { name: "Taban derinliği", exact: true }).press("End");
    await expect(diagram.getByText("75 m derinlik · 100 ms toplam", { exact: true })).toBeVisible();
    await sonar.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(sonar.getByText("Yankı 75 m dönerek dönüştürücüye ulaşıyor.", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const ultrasound = page.locator(`${surface} figure[data-section-figure="${ultrasoundEchoTitle}"]`);
    await expect(ultrasound.getByRole("img").getByText("gidiş", { exact: true })).toBeVisible();
    await expect(ultrasound.getByRole("img").getByText("dönüş", { exact: true })).toBeVisible();
    const photo = page.locator(surface).getByRole("button", { name: `${fetalUltrasoundTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(409);
    await photo.press("Enter");
    const dialog = page.getByRole("dialog", { name: fetalUltrasoundTitle, exact: true });
    await expect(dialog.getByRole("img")).toHaveAccessibleName(/4D ultrason/);
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    if (surface === ".guide-section") {
      await captureStudyDiagram(page, diagram, info.outputPath("sonar-320.png"));
    } else {
      const example = page.locator(".cheat-examples .worked-example").filter({ hasText: sonarEchoExample.title });
      await example.locator(":scope > summary").press("Enter");
      const solution = example.locator(".cheat-solution");
      await solution.locator("summary").press("Enter");
      const result = solution.locator(`figure[data-section-figure="${sonarExampleFigure}"]`).getByRole("img");
      await expect(result.getByText("60 m derinlik · 80 ms toplam", { exact: true })).toBeVisible();
      await expect(solution).toContainText("0,040 s");
    }
  }

  expect(learning(await storage(page))).toEqual(before);
});
