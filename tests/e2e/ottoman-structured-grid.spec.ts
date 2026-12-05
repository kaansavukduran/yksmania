import { expect, test } from "@playwright/test";
import { ottomanStructuredGridSource, ottomanStructuredGridTitle } from "../../src/learning/ottomanStructuredGrid";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("classifies a battle, a place and a vessel in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const cases = [
    ["Siyasi aktör", "Habsburglar"],
    ["Yer ve olay", "Preveze 1538’de yapılan bir deniz savaşıdır"],
    ["İnsan ve araç", "1682’de kalyon düzenine"],
    ["Ticaret ve keşif", "Pusula yön bulmayı kolaylaştırdı"],
  ] as const;
  for (const [reader, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanStructuredGridTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(figure.getByRole("link", { name: "TTKB Tarih 10 · Yapılandırılmış grid" }))
      .toHaveAttribute("href", ottomanStructuredGridSource);
    await expect(table.getByRole("rowheader")).toHaveCount(6);
    await expect(table.getByRole("row", { name: /İnsan ve gemi.*Süvari.*levent.*kalyon/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Yerler.*Marmara.*Karadeniz.*Akdeniz.*Kızıldeniz/ })).toBeVisible();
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

    if (reader === ".guide-section")
      await captureStudyDiagram(page, graphic, info.outputPath("kara-deniz-kayitlari.png"));
    const example = page.locator(".worked-example").filter({ hasText: "Üç kayıttan savaş, yer ve araç seç" });
    await example.locator(":scope > summary").press("Enter");
    const solutionGraphic = example.locator(selector).getByRole("img");
    await expect(solutionGraphic).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("Preveze olay, Kızıldeniz yer, kalyon araçtır");
    await expect(solutionGraphic).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
