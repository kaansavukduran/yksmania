import { expect, test } from "@playwright/test";
import { ottomanCityServicesExample, ottomanCityServicesSource, ottomanCityServicesTitle } from "../../src/learning/ottomanCityServices";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("distinguishes city services and the documented revenue relationship offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);
  const services = [
    ["Cami", "İbadet", "ibadet mekânıdır"],
    ["Medrese", "Eğitim", "finansmanının ayrıntılarını"],
    ["İmaret", "Yemek ve yardım", "hangi gelirin ayrıldığını"],
    ["Çarşı", "Üretim ve alışveriş", "belgede ayrıldığı"],
    ["Hamam", "Yıkanma ve gündelik kullanım", "aynı yılda kurulduğunu"],
  ];
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanCityServicesTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const picks = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Fetihle gelen dönüşüm" }))
      .toHaveAttribute("href", ottomanCityServicesSource);
    await expect(table.getByRole("rowheader")).toHaveCount(5);
    await drawing.getByText("Medrese", { exact: true }).click();
    await expect(picks.getByRole("button", { name: "Medrese", exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const [building, job, note] of services) {
      const button = picks.getByRole("button", { name: building, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-pick-card")).toContainText(job);
      await expect(figure.locator(".sf-pick-card")).toContainText(note);
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: building, exact: true }) });
      await expect(row.getByRole("cell", { name: job, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("mahalle-hizmetleri.png"), animations: "disabled" });
    }
    const example = page.locator(".worked-example").filter({ hasText: ottomanCityServicesExample.title });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${ottomanCityServicesExample.answer} ${ottomanCityServicesExample.check}`, { exact: true },
      )).toBeVisible();
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${ottomanCityServicesExample.answer}`, { exact: true })).toBeVisible();
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
