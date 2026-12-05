import { expect, test } from "@playwright/test";
import { ottomanFourFrontsMapSource, ottomanFourFrontsTitle } from "../../src/learning/ottomanFourFronts";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares the four fronts and the limits of each result without learning credit", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const cases = [
    ["Orta Avrupa", "Viyana 1529’da kuşatıldı", "Macar Krallığı ve Habsburg hanedanı"],
    ["Doğu", "Bağdat ve Basra’da Osmanlı idaresi tanındı", "Safeviler"],
    ["Akdeniz", "1560 Cerbe deniz zaferleridir", "Denizci güçler"],
    ["Hint Okyanusu", "Portekiz’in tümüyle çekildiği sonucu çıkmaz", "Portekiz"],
  ];
  for (const [reader, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanFourFrontsTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Kanuni dönemi haritası" }))
      .toHaveAttribute("href", ottomanFourFrontsMapSource);
    await expect(table.getByRole("rowheader")).toHaveCount(4);
    await expectWholeWords(table);
    const controls = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç", exact: true });
    for (const [name, result, actor] of cases) {
      const button = controls.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(controls.locator('button[aria-pressed="true"]')).toHaveCount(1);
      await expect(figure.locator(".sf-readout")).toContainText(result);
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name, exact: true }) });
      await expect(row.getByRole("cell", { name: actor, exact: true })).toBeVisible();
      const label = graphic.getByText(name, { exact: true });
      await expect(label).toBeVisible();
      expect(await label.evaluate((node) => {
        const m = (node as SVGGraphicsElement).getScreenCTM()!;
        return parseFloat(getComputedStyle(node).fontSize) * Math.hypot(m.a, m.b);
      })).toBeGreaterThanOrEqual(11);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("cephe-karsilastirmasi.png"));
    const example = page.locator(".worked-example").filter({ hasText: "Üs, kuşatma ve antlaşmayı ayrı kaydet" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("Viyana’nın alınamaması");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
