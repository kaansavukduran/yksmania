import { expect, test } from "@playwright/test";
import { orbitalWaterTitle, paperclipPhotoTitle, surfaceForceSolutionTitle, surfaceForceTitle } from "../../src/learning/mebiSurfaceObservation";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens real water observations and traces two surface force arrows in both offline readers", async ({ page, context }, info) => {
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
      [orbitalWaterTitle, 600, 900, /yaklaşık küre/],
      [paperclipPhotoTitle, 960, 640, /su yüzeyi çukurlaşıyor/],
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

    const scope = `${surface} figure[data-section-figure="${surfaceForceTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("img").getByText("15°", { exact: true })).toHaveCount(2);
    await expect(figure.getByRole("listitem").filter({ hasText: "0,932 mN" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("img").getByText("30°", { exact: true })).toHaveCount(2);
    await expect(figure.getByRole("listitem").filter({ hasText: "1,8 mN" })).toBeVisible();
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "2,546 mN" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: "İki temas kenarının yukarı desteğini hesapla" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${surfaceForceSolutionTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    await expect(example.getByText(/= 0,0018 N/)).toBeVisible();
    if (surface === ".guide-section") {
      await captureStudyDiagram(page, solution.getByRole("img"), info.outputPath("atas-yuzey-kuvveti.png"));
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
