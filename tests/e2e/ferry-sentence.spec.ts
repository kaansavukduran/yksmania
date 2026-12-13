import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { ferrySentenceTitle, positions, transferChecks, transferSolution } from "../../src/learning/ferrySentence";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("moves a whole ferry predicate and revises the new sentence offline without changing progress", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=cumle-turleri");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: ferrySentenceTitle, exact: true }).press("Enter");
  const lesson = page.locator(".ferry-sentence");
  const press = (label: string, name: string) => lesson.getByRole("group", { name: label, exact: true })
    .getByRole("button", { name, exact: true }).press("Enter");
  const image = lesson.getByRole("img");
  for (const [type, polarity, phrase, kind] of [
    ["Hareket", "Olumlu", "hareket etti", "fiil cümlesi"],
    ["Hareket", "Olumsuz", "hareket etmedi", "fiil cümlesi"],
    ["Konum", "Olumlu", "iskeledeydi", "isim cümlesi"],
    ["Konum", "Olumsuz", "iskelede değildi", "isim cümlesi"],
  ]) {
    await press("Ne anlatacaksın?", type);
    await press("Yargı", polarity);
    for (const slot of [0, 1, 2]) {
      await press("Yüklemi taşı", positions[slot]);
      const actual = slot === 0 ? phrase[0].toLocaleUpperCase("tr-TR") + phrase.slice(1) : phrase;
      await expect(lesson.locator(".ferry-line strong")).toHaveText(actual);
      await expect(image).toHaveAccessibleName(new RegExp(actual));
      await expect(image.locator('[data-picture="predicate"]')).toHaveAttribute("data-slot", String(slot));
      await expect.poll(() => image.evaluate(svg => {
        const card = svg.querySelector('[data-picture="predicate"] rect')!.getBoundingClientRect();
        const ticket = svg.getBoundingClientRect();
        return Math.round((card.left + card.width / 2 - ticket.x) / ticket.width * 350);
      })).toBe(67 + 108 * slot);
      await expect(lesson.locator("dt")).toHaveText([
        "Yüklemin yeri · " + (slot === 2 ? "kurallı" : "devrik"), "Yüklemin türü · " + kind,
        "Anlam · " + polarity.toLocaleLowerCase("tr-TR"), "Yapı · basit",
      ]);
      expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
  }
  const check = lesson.getByRole("button", { name: "Cümleyi kontrol et" });
  const result = lesson.getByRole("status");
  await expect(check).toBeDisabled();
  await expect(lesson).not.toContainText(transferSolution);
  for (const [i, field] of transferChecks.entries()) await press(field.question, i ? field.answer : "değildi");
  await check.press("Enter");
  await expect(result).toContainText(transferChecks[0].hint);
  await press("Tam yüklemi seç", "hazır değildi");
  await expect(result).toBeEmpty();
  await check.press("Enter");
  await expect(result).toContainText(transferSolution);

  await page.goto("./#/cheatsheets?topic=detail-262");
  const sheet = page.locator(".cheat-section .ferry-sentence");
  await expect(sheet.getByRole("img")).toHaveCount(4);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(4);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet).toContainText(transferSolution);
  await expect(sheet.locator(".ferry-line")).toHaveText([
    "O sabah vapur hareket etti.", "O sabah hareket etti vapur.",
    "O sabah iskeledeydi vapur.", "O sabah iskelede değildi vapur.",
  ]);
  expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
