import { expect, test } from "@playwright/test";
import { timarRecordCompletionExample, timarRecordCompletionTitle } from "../../src/learning/timarRecordCompletion";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reveals four answers one at a time in the history readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const answers = ["Dirlik geliri", "Cebelü", "Doğrudan maaş yükü azalır", "Toprağın mülkiyeti geçmez"];

  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-askeri-teskilat"],
    [".cheat-section", "cheatsheets?topic=detail-234"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${timarRecordCompletionTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(drawing.getByText("?", { exact: true })).toHaveCount(4);
    for (const answer of answers) await expect(drawing.getByText(answer, { exact: true })).toHaveCount(0);
    const section = page.locator(reader).filter({ has: page.locator(selector) });
    await expect(section.getByRole("table").getByRole("rowheader", { name: "Mülkiyet sınırı", exact: true })).toBeVisible();
    await expect(section.getByRole("table").getByRole("cell", { name: "Yetki yazısında yalnız belirli gelirin toplanması var." })).toBeVisible();
    for (const [index, answer] of answers.entries()) {
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(drawing.getByText(answer, { exact: true })).toBeVisible();
      await expect(drawing.getByText("?", { exact: true })).toHaveCount(3 - index);
      for (const later of answers.slice(index + 1)) await expect(drawing.getByText(later, { exact: true })).toHaveCount(0);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("timar-kaydi.png"), animations: "disabled" });
    }
    const example = page.locator(".worked-example").filter({ hasText: timarRecordCompletionExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${timarRecordCompletionExample.answer} ${timarRecordCompletionExample.check}`, { exact: true },
      )).toBeVisible();
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${timarRecordCompletionExample.answer}`, { exact: true })).toBeVisible();
    }
    await expect(example.locator(selector).getByRole("img").getByText("?", { exact: true })).toHaveCount(4);
  }
  expect(learning(await storage(page))).toEqual(before);
});
