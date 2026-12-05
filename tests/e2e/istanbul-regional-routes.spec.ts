import { expect, test } from "@playwright/test";
import { istanbulRegionalRoutesSource, istanbulRegionalRoutesTitle } from "../../src/learning/istanbulRegionalRoutes";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("follows the two straits on an accessible map in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figureSelector = `figure[data-section-figure="${istanbulRegionalRoutesTitle}"]`;
    const scope = `${surface} ${figureSelector}`;
    const figure = page.locator(scope);
    const image = figure.getByRole("img");
    await expect(image).toHaveAccessibleName(/İstanbul Boğazı, Marmara, Çanakkale Boğazı/);
    await expect(image.locator("desc")).toContainText("İstanbul Boğazı, Marmara, Çanakkale Boğazı");
    await expect(image.getByText("Afrika", { exact: true })).toBeVisible();
    await expect(figure.getByRole("link", { name: "TTKB Tarih 10 · Harita 1", exact: true })).toHaveAttribute("href", istanbulRegionalRoutesSource);

    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(image.getByText("İstanbul", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByRole("listitem").filter({ hasText: /İstanbul Boğazı ile Marmara/ })).toBeVisible();
    await expect(image.getByText("Karadeniz", { exact: true })).toBeVisible();
    await expect(image.getByText("Ege", { exact: true })).toBeVisible();
    await expect(image.getByText("Akdeniz", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section")
      await captureStudyDiagram(page, image, info.outputPath("istanbul-su-yolu.png"));

    const section = page.locator(surface).filter({ has: page.locator(figureSelector) });
    const table = section.getByRole("table");
    await expect(table.getByRole("columnheader", { name: "Bağladığı sular" })).toBeVisible();
    await expect(table.getByRole("row", { name: /İstanbul Karadeniz ve Marmara/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Çanakkale Marmara ve Ege/ })).toBeVisible();
    await expectWholeWords(table);

    const example = page.locator(".worked-example").filter({ hasText: "İki su geçidini haritadan sırala" });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(figureSelector);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(solution.getByRole("img")).toBeVisible();
    await expect(example.getByText("İstanbul Boğazı → Marmara → Çanakkale Boğazı.", { exact: false })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
