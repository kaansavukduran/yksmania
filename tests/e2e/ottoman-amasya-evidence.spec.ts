import { expect, test } from "@playwright/test";
import { ottomanAmasyaSource, ottomanAmasyaTitle, ottomanTabrizSource } from "../../src/learning/ottomanAmasyaEvidence";
import { captureStudyDiagram, expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("separates entering Tabriz from treaty recognition and later administration", async ({ page, context }, info) => {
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
    const selector = `figure[data-section-figure="${ottomanAmasyaTitle}"]`;
    const section = page.locator(reader).filter({ has: page.locator(selector) });
    const figure = section.locator(selector);
    const table = section.getByRole("table");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    const back = figure.getByRole("button", { name: "Geri", exact: true });
    const readout = figure.locator(".sf-readout");
    const row = (label: string) => table.getByRole("row").filter({
      has: page.getByRole("rowheader", { name: label, exact: true }),
    });
    await expect(figure.getByRole("link", { name: "TDV · Amasya Antlaşması", exact: true }))
      .toHaveAttribute("href", ottomanAmasyaSource);
    await expect(figure.getByRole("link", { name: "TDV · Tebriz", exact: true }))
      .toHaveAttribute("href", ottomanTabrizSource);
    await expectWholeWords(table);
    await expect(row("1534 ve 1548")).toContainText("kısa süre");
    await expect(row("1555")).toContainText("Bağdat ve Basra");
    await expect(row("1555")).toContainText("Tebriz Safevi");
    await expect(row("1585")).toContainText("1603");
    await expect(readout).toContainText("1534–1535 Irakeyn Seferi");
    for (const label of ["1548–1549 ikinci sefer", "1553–1555 Nahçıvan Seferi", "1555 Amasya Antlaşması"]) {
      await next.press("Enter");
      await expect(readout).toContainText(label);
      expect(await page.evaluate(svgLayoutAudit, { scope: `${reader} ${selector}`, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(readout).toContainText("Tebriz Safevi");
    await expect(readout).toContainText("1578");
    if (reader === ".guide-section") await captureStudyDiagram(page, figure.getByRole("img"), info.outputPath("amasya-320.png"));
    await back.press("Enter");
    await expect(readout).toContainText("1553–1555 Nahçıvan Seferi");

    const example = page.locator(".worked-example").filter({ hasText: "Bir ordu şehre girmişse kayıtta ne aranır?" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("diplomatik tanınmayı");
  }
  expect(learning(await storage(page))).toEqual(before);
});
