import { expect, test } from "@playwright/test";
import { anatolianTeachersSource, anatolianTeachersTitle } from "../../src/learning/anatolianTeachers";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares six Anatolian figures with their distinguishing clues offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await openCourse(page, { lesson: "osmanli-medeniyeti", search: "Osmanlı medeniyeti" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const people = [
    ["Yesevî", "Ahmet Yesevî", "Hikmet geleneği"],
    ["Mevlânâ", "Mevlânâ Celâleddîn-i Rûmî", "Mesnevî"],
    ["Yunus Emre", "Yunus Emre", "Halk diline yakın Türkçe şiir"],
    ["Hacı Bektâş", "Hacı Bektâş-ı Velî", "herkese eşit yaklaşım"],
    ["Hacı Bayrâm", "Hacı Bayrâm-ı Velî", "Ankara çevresi"],
    ["Ahî Evran", "Ahî Evran", "Ahilik yoluyla örgütlenmesi"],
  ] as const;
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-medeniyeti"],
    [".cheat-section", "cheatsheets?topic=detail-235"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${anatolianTeachersTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Anadolu’nun kandilleri" }))
      .toHaveAttribute("href", anatolianTeachersSource);
    const drawing = figure.getByRole("img");
    const picks = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç" });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("rowheader")).toHaveCount(6);
    await drawing.getByText("Ahî Evran", { exact: true }).click();
    await expect(picks.getByRole("button", { name: "Ahî Evran", exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const [short, full, clue] of people) {
      const button = picks.getByRole("button", { name: short, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-pick-card")).toContainText(full);
      await expect(figure.locator(".sf-pick-card")).toContainText(clue);
      const row = table.getByRole("row").filter({ has: page.getByRole("rowheader", { name: full, exact: true }) });
      await expect(row.getByRole("cell", { name: new RegExp(clue) })).toBeVisible();
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    if (reader === ".guide-section") {
      await drawing.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
      await drawing.screenshot({ path: info.outputPath("anadolunun-kandilleri.png"), animations: "disabled" });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
