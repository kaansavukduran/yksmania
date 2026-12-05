import { expect, test } from "@playwright/test";
import { ottomanConditionsExample, ottomanConditionsSource, ottomanConditionsTitle } from "../../src/learning/ottomanConditions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares four changed records without granting progress offline", async ({ page, context }, info) => {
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
    const selector = `figure[data-section-figure="${ottomanConditionsTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Gelir, reaya ve personel kaynağı" }))
      .toHaveAttribute("href", ottomanConditionsSource);
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    const controls = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    await drawing.getByText("Toprak hakkı", { exact: true }).click();
    await expect(controls.getByRole("button", { name: "Toprak üzerindeki hak", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(drawing.getByText("Yetki biçimi değişir", { exact: true })).toBeVisible();

    for (const [name, label, detail] of [
      ["Birliğin geliri", "Tımarlı sipahi", "tek başına belirli bir Kapıkulu ocağını kesinleştirmez"],
      ["Askerin seçildiği grup", "Devşirme", "değişen kayıt devşirme"],
      ["Toprak üzerindeki hak", "Yetki biçimi değişir", "başka araçlarla denetim"],
      ["Yerleşim kaydı", "İskân kanıtı", "bütün bölgenin aynı statüde"],
    ]) {
      const selection = controls.getByRole("button", { name, exact: true });
      await selection.press("Enter");
      await expect(selection).toHaveAttribute("aria-pressed", "true");
      await expect(drawing.getByText(label, { exact: true })).toBeVisible();
      await expect(figure.locator(".sf-pick-card")).toContainText(detail);
      await expect(table.getByRole("rowheader", { name, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("iskan-kaydi.png"), animations: "disabled" });
    }
    const example = page.locator(".worked-example").filter({ hasText: ottomanConditionsExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${ottomanConditionsExample.answer} ${ottomanConditionsExample.check}`, { exact: true },
      )).toBeVisible();
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${ottomanConditionsExample.answer}`, { exact: true })).toBeVisible();
      await expect(example.getByText(`Kontrol: ${ottomanConditionsExample.check}`, { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
