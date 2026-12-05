import { expect, test } from "@playwright/test";
import { vakfiyeConditionExample, vakfiyeConditionTitle } from "../../src/learning/vakfiyeConditionEvidence";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the evidence and updates the conclusion through either reader offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);
  const cases = [
    ["Süre kaydı yok", "Dayanak yok", "bu metinden çıkaramazsın"],
    ["Hizmet sürüyor", "Metinle çelişir", "açık cümleyle çelişiyor"],
    ["Hizmet sona eriyor", "Metin destekler", "yalnız bu kurmaca kayda aittir"],
  ];
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${vakfiyeConditionTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const picks = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(3);
    await drawing.getByText("Hizmet sürüyor", { exact: true }).click();
    await expect(picks.getByRole("button", { name: "Hizmet sürüyor", exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const [record, decision, reason] of cases) {
      const button = picks.getByRole("button", { name: record, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(drawing.getByText(decision, { exact: true })).toBeVisible();
      await expect(figure.locator(".sf-pick-card")).toContainText(reason);
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: record, exact: true }) });
      await expect(row.getByRole("cell", { name: decision, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("vakfiye-kosulu.png"), animations: "disabled" });
    }
    const example = page.locator(".worked-example").filter({ hasText: vakfiyeConditionExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${vakfiyeConditionExample.answer} ${vakfiyeConditionExample.check}`, { exact: true },
      )).toBeVisible();
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${vakfiyeConditionExample.answer}`, { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
