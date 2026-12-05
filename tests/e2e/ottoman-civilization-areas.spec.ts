import { expect, test } from "@playwright/test";
import {
  ottomanCivilizationOverviewSource,
  ottomanCivilizationOverviewTitle,
} from "../../src/learning/ottomanCivilizationAreas";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the four areas of Ottoman civilization in both readers offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const entries = [
    ["İdare", "Devletin hangi işi", "Seyfiye askerî", "Seyfiye, Kalemiye, İlmiye"],
    ["Bilgi", "Bilgi nerede", "Kütüphane yazılı", "Medrese, Tekke, Kütüphane"],
    ["Toplum", "Üretim ve dayanışma", "Vakıf geliri", "Ahilik, Vakıf, Reaya"],
    ["Kültür", "Bir anlatı, belge", "Şiir ve sohbet", "Sözlü, Kitabî, Zanaat"],
  ] as const;
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanCivilizationOverviewTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Dördüncü ünite özeti" }))
      .toHaveAttribute("href", ottomanCivilizationOverviewSource);
    const drawing = figure.getByRole("img");
    const picks = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(4);
    await drawing.getByText("Bilgi", { exact: true }).click();
    await expect(picks.getByRole("button", { name: "Bilgi", exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const [name, question, answer, examples] of entries) {
      const button = picks.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-pick-card")).toContainText(question);
      await expect(figure.locator(".sf-pick-card")).toContainText(answer);
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name, exact: true }) });
      await expect(row.getByRole("cell", { name: examples, exact: true })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("medeniyet-alanlari.png"), animations: "disabled" });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
