import { expect, test } from "@playwright/test";
import { ottomanDiscoveryMatchesSource, ottomanDiscoveryMatchesTitle } from "../../src/learning/ottomanDiscoveryMatches";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares five effects of overseas voyages in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const cases = [
    ["Baharat", "Akdeniz ticaretinin bir anda ortadan kalktığını"],
    ["Amerika", "Kıtada yaşayan toplumların tarihini"],
    ["İngiltere", "deniz ticareti ve sömürge rekabetinde"],
    ["Sanayi", "teknoloji, enerji, emek ile pazarlar"],
    ["Aztekler", "Tenochtitlan’ı 1521’de kuşatıp aldı"],
  ] as const;
  for (const [reader, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanDiscoveryMatchesTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(figure.getByRole("link", { name: "TTKB Tarih 10 · Coğrafi Keşifler tablosu" }))
      .toHaveAttribute("href", ottomanDiscoveryMatchesSource);
    await expect(table.getByRole("rowheader")).toHaveCount(5);
    await expect(table.getByRole("row", { name: /Baharat Ticaret/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Aztekler Fetih/ })).toBeVisible();
    await expectWholeWords(table);

    const controls = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç", exact: true });
    for (const [name, detail] of cases) {
      const button = controls.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(controls.locator('button[aria-pressed="true"]')).toHaveCount(1);
      await expect(figure.locator(".sf-readout")).toContainText(detail);
      const label = graphic.getByText(name, { exact: true });
      await expect(label).toBeVisible();
      expect(await label.evaluate((node) => {
        const matrix = (node as SVGGraphicsElement).getScreenCTM()!;
        return parseFloat(getComputedStyle(node).fontSize) * Math.hypot(matrix.a, matrix.b);
      })).toBeGreaterThanOrEqual(11);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("bes-kesif-sonucu.png"));

    const example = page.locator(".worked-example").filter({ hasText: "Yeni rota açıldığında eski limanı kontrol et" });
    await example.locator(":scope > summary").press("Enter");
    const solutionGraphic = example.locator(selector).getByRole("img");
    await expect(solutionGraphic).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("Eski Akdeniz ticareti sürdü");
    await expect(solutionGraphic).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);
});
