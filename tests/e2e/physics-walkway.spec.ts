import { expect, test } from "@playwright/test";
import { walkwayPhotoTitle, walkwaySolutionTitle, walkwayTitle } from "../../src/learning/mebiWalkway";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("views the moving walkway from the ground and from a rider offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=dogrusal-hareket"],
    [".cheat-section", "cheatsheets?topic=detail-116"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const photo = page.locator(surface).getByRole("button", { name: `${walkwayPhotoTitle}: görseli büyüt`, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(960);
    await photo.press("Enter");
    const modal = page.getByRole("dialog", { name: walkwayPhotoTitle, exact: true });
    await expect(modal.getByRole("img")).toHaveAccessibleName(/iki paralel hareketli bant/);
    await page.keyboard.press("Escape");
    await expect(photo).toBeFocused();

    const scope = `${surface} figure[data-section-figure="${walkwayTitle}"]`;
    const figure = page.locator(scope);
    const slider = figure.getByRole("slider", { name: /Zaman/ });
    await slider.press("End");
    await expect(figure.getByRole("listitem").filter({ hasText: "A 4 m, B 6 m" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "A 0 m, B 2 m" })).toBeVisible();
    await expect(figure.getByRole("listitem").filter({ hasText: "Yer işareti −4 m" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "Yan yana giden yolcular birbirini nasıl görür?" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${walkwaySolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("platform-referansi.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
