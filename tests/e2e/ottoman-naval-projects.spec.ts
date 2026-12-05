import { expect, test } from "@playwright/test";
import { ottomanNavalProjectsSource, ottomanNavalProjectsTitle } from "../../src/learning/ottomanNavalProjects";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes a canal plan from a completed voyage without awarding learning credit", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanNavalProjectsTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByRole("link", { name: "TTKB Tarih 10 · Kara ve deniz gücü çalışma kâğıdı" }))
      .toHaveAttribute("href", ottomanNavalProjectsSource);
    await expect(graphic.getByText("Don", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Volga", { exact: true })).toBeVisible();
    await expect(graphic.locator("line.sf-dash")).toHaveCount(1);
    await expect(figure.getByRole("listitem").filter({ hasText: "1569’da kanal açılmadı" })).toBeVisible();

    await next.press("Enter");
    await expect(graphic.getByText("Akdeniz", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Kızıldeniz", { exact: true })).toBeVisible();
    await expect(graphic.locator("line.sf-dash")).toHaveCount(1);
    await expect(figure.getByRole("listitem").filter({ hasText: "Bugünkü kanal 1869’da açıldı" })).toBeVisible();

    await next.press("Enter");
    await expect(graphic.getByText("Diu", { exact: true })).toBeVisible();
    await expect(graphic.getByText("Gerçekleşen sefer", { exact: true })).toBeVisible();
    await expect(graphic.locator("line.sf-dash")).toHaveCount(0);
    await expect(graphic.locator("line.sf-bold")).toHaveCount(1);
    await expect(figure.getByRole("listitem").filter({ hasText: "Diu kalesi alınamadı" })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (reader === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("diu-seferi.png"));

    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(3);
    await expect(table.getByRole("row", { name: /Don–Volga.*1569’da kanal açılmadı/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Hint seferi.*Diu kalesi alınamadı/ })).toBeVisible();
    await expectWholeWords(table);

    const example = page.locator(".worked-example").filter({ hasText: "Kara üssü, kanal tasarısı ve sefer kaydını karşılaştır" });
    await example.locator(":scope > summary").press("Enter");
    const solutionGraphic = example.locator(selector).getByRole("img");
    await expect(solutionGraphic.first()).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("Belgrad kara üssünü");
    await expect(solutionGraphic).toHaveCount(2);
    await expect(solutionGraphic.first()).toBeVisible();
    await expect(solutionGraphic.last()).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
