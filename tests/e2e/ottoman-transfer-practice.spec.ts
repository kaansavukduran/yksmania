import { expect, test } from "@playwright/test";
import {
  ottomanTransferPracticeExample, ottomanTransferPracticeSource, ottomanTransferPracticeTitle,
} from "../../src/learning/ottomanTransferPractice";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("uses the five-stage rehearsal and a new evidence record in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const stages = [
    ["Not açık", "Kişi, kurum ve işi eşleştir."],
    ["Tek ipucu", "Yalnız eylemden yola çık."],
    ["Not kapalı", "Karışık soruları tek başına çöz."],
    ["Yeni kayıt", "Bir mahalle veya vakıf metni aç."],
    ["Onarım", "İlk hatanın nedenini bul."],
  ];
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanTransferPracticeTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const section = page.locator(reader).filter({ has: page.locator(selector) });
    const table = section.getByRole("table");
    const forward = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Kurumların işleri" }))
      .toHaveAttribute("href", ottomanTransferPracticeSource);
    await expect(table.getByRole("rowheader")).toHaveCount(5);
    const labelSize = await drawing.getByText("Not açık", { exact: true }).evaluate((label) => {
      const matrix = (label as SVGGraphicsElement).getScreenCTM()!;
      return parseFloat(getComputedStyle(label).fontSize) * Math.hypot(matrix.a, matrix.b);
    });
    expect(labelSize).toBeGreaterThanOrEqual(11);
    for (const [index, [label, note]] of stages.entries()) {
      if (index > 0) await forward.press("Enter");
      await expect(drawing.getByText(label, { exact: true })).toBeVisible();
      await expect(table.getByRole("rowheader", { name: label, exact: true })).toBeVisible();
      await expect(figure).toContainText(note);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(forward).toBeDisabled();
    if (reader === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("tarih-aktarim.png"));
    await figure.getByRole("button", { name: "Geri", exact: true }).press("Enter");
    await expect(figure).toContainText(stages[3][1]);
    await expect(figure).not.toContainText(stages[4][1]);

    const example = page.locator(".worked-example").filter({ hasText: ottomanTransferPracticeExample.title });
    await expect(example).toHaveCount(1);
    await example.locator(":scope > summary").press("Enter");
    await expect(example.getByText(ottomanTransferPracticeExample.prompt, { exact: true })).toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${ottomanTransferPracticeExample.answer} ${ottomanTransferPracticeExample.check}`,
        { exact: true },
      )).toBeVisible();
    } else {
      await expect(example.getByText(`Sonuç: ${ottomanTransferPracticeExample.answer}`, { exact: true })).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${ottomanTransferPracticeExample.answer}`, { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
