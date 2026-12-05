import { expect, test } from "@playwright/test";
import { bayezidPaintingTitle, fetretCentresTitle, fetretCentresExample } from "../../src/learning/fetretPoliticalCentres";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the historical painting and compares power centres in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const name = `${bayezidPaintingTitle}: görseli büyüt`;
    const imageSection = page.locator(reader).filter({ has: page.getByRole("button", { name, exact: true }) });
    const image = imageSection.getByRole("button", { name, exact: true });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.getByRole("img").evaluate((element: HTMLImageElement) => [element.naturalWidth, element.naturalHeight])).toEqual([1600, 980]);
    await expect(imageSection.getByRole("link", { name: "Kamu malı", exact: true })).toBeVisible();
    await image.press("Enter");
    await expect(page.getByRole("dialog", { name: bayezidPaintingTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(image).toBeFocused();

    const scope = `${reader} figure[data-section-figure="${fetretCentresTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("listitem").filter({ hasText: "Karesi bu süreçte ayrılmadı" })).toBeVisible();
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    const picture = figure.getByRole("img");
    for (const city of ["Edirne", "Bursa", "Tokat ve Amasya"]) await expect(picture.getByText(city, { exact: true })).toBeVisible();
    if (reader === ".guide-section") await captureStudyDiagram(page, picture, info.outputPath("fetret-merkezler.png"));
    await next.press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: "1413’te" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });

    const example = page.locator(".worked-example").filter({ hasText: fetretCentresExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${fetretCentresTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByText("İsa Çelebi", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
