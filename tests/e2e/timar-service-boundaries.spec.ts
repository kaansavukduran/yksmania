import { expect, test } from "@playwright/test";
import { timarDutyExample, timarServiceSource, timarServiceTitle } from "../../src/learning/ottomanAuthorityEvidence";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces recorded revenue and distinguishes lawful collection from extra demands offline", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-askeri-teskilat"],
    [".cheat-section", "cheatsheets?topic=detail-234"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figureSelector = `figure[data-section-figure="${timarServiceTitle}"]`;
    const scope = `${reader} ${figureSelector}`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Tahrir ve kadı denetimi" }))
      .toHaveAttribute("href", timarServiceSource);
    await expect(figure.locator(".sf-readout")).toContainText("resmî kayda geçirir");
    for (const label of ["Gelir tahsis edilir", "Köylü üretir ve öder", "Sipahi geliri toplar", "Cebelü yetiştirilir", "Sefere katılırlar", "Kadı denetler"]) {
      await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(figure.locator(".sf-step-label")).toContainText(label);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(figure.locator(".sf-readout")).toContainText("kanuni haklarıyla yükümlülüklerinin uygulanmasını denetler");
    const section = page.locator(reader).filter({ has: page.locator(figureSelector) });
    const lastRow = section.getByRole("row").filter({ has: page.getByRole("rowheader", { name: "Barış zamanı", exact: true }) });
    await expect(lastRow.getByRole("cell", { name: /Kadı kanuni görev sınırlarını/ })).toBeVisible();
    const example = page.locator(".worked-example").filter({ hasText: timarDutyExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${timarDutyExample.answer} ${timarDutyExample.check}`, { exact: true },
      )).toBeVisible();
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${timarDutyExample.answer}`, { exact: true })).toBeVisible();
      await expect(example.getByText(`Kontrol: ${timarDutyExample.check}`, { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
