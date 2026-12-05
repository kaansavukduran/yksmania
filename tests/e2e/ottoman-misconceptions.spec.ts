import { expect, test } from "@playwright/test";
import { ottomanMisconceptionsSource, ottomanMisconceptionsTitle } from "../../src/learning/ottomanMisconceptions";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares eight historical mistakes in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  const cases = [
    ["Üst grup", "Kapıkulu yalnız Yeniçeri Ocağıdır.", "başka piyade ocakları ve süvariler"],
    ["Kişi kaynağı", "Pençik ile devşirme aynı yoldur.", "başlangıç grubu savaş esirleridir"],
    ["Mülkiyet", "Tımarlı sipahi toprağı satın almış olur.", "gelirin tahsisi"],
    ["Ödeme", "Tımarlı sipahi merkezden düzenli ulufe alır.", "ayırıcı gelir kaynağı dirliktir"],
    ["Yardımcılar", "Azeb ve akıncı doğrudan Kapıkulu ocaklarıdır.", "yardımcı veya sınır görevleri"],
    ["Seçim", "Devşirme bütün Hristiyan çocuklara uygulanır.", "belirli aileleri ve koşulları"],
    ["Cebelü", "Cebelü, sipahinin ücretli ev hizmetlisidir.", "donanımlı atlı askerdir"],
    ["Barış zamanı", "Askerî kurumlar yalnız savaşla ilgilenir.", "üretim, tahsil, güvenlik"],
  ];
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-askeri-teskilat"],
    [".cheat-section", "cheatsheets?topic=detail-234"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanMisconceptionsTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Ordu ve tımar" }))
      .toHaveAttribute("href", ottomanMisconceptionsSource);
    const drawing = figure.getByRole("img");
    const picks = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(8);
    await drawing.getByText("Mülkiyet", { exact: true }).click();
    await expect(picks.getByRole("button", { name: "Mülkiyet", exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const [name, claim, correction] of cases) {
      const button = picks.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-pick-card")).toContainText(claim);
      await expect(figure.locator(".sf-pick-card")).toContainText(correction);
      await expect(table.getByRole("rowheader", { name: claim, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("sekiz-yanilgi.png"), animations: "disabled" });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
