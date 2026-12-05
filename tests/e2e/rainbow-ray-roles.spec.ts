import { expect, test } from "@playwright/test";
import { rainbowPhotoTitle, rainbowRayExample, rainbowRaySolutionTitle, rainbowRayTitle } from "../../src/learning/mebiRainbowRay";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces red and violet in the same water drop and opens the actual photo offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=isigin-kirilmasi"],
    [".cheat-section", "cheatsheets?topic=detail-135"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const photo = page.locator(surface).getByRole("button", { name: `${rainbowPhotoTitle}: görseli büyüt`, exact: true });
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(960);
    await photo.press("Enter");
    await expect(page.getByRole("dialog", { name: rainbowPhotoTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${rainbowRayTitle}"]`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const readout = figure.getByRole("listitem");
    await expect(drawing.getByText("Kırmızı: 42,33°", { exact: true })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(drawing.getByText("Mor: 40,64°", { exact: true })).toBeVisible();
    await expect(readout.filter({ hasText: "İki kırılma ve bir iç yansıma çizildi." })).toBeVisible();
    const slider = figure.getByRole("slider");
    await slider.press("Home");
    await expect(slider).toHaveValue("65");
    await expect(drawing.getByText("Mor: 34,7°", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("damladan-cikan-mor-isin.png"));

    const example = page.locator(".worked-example").filter({ hasText: rainbowRayExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${rainbowRaySolutionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img").getByText("Kırmızı: 42,37°", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
