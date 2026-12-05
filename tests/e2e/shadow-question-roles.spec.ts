import { expect, test } from "@playwright/test";
import { observerShadowQuestionFigures, overlappingShadowQuestionFigures, pointShadowQuestionFigures, separatedShadowQuestionFigures } from "../../src/learning/shadowQuestionFigures";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

const cards = new Map([
  [1, { figures: pointShadowQuestionFigures, result: "24 cm", answer: 1 }],
  [4, { figures: overlappingShadowQuestionFigures, result: "6 cm", answer: 2 }],
  [7, { figures: separatedShadowQuestionFigures, result: "0 cm", answer: 3 }],
  [8, { figures: observerShadowQuestionFigures, result: "Yarı gölge", answer: 0 }],
]);

test("loads four shadow figures, opens remembered solution steps, and records assisted answers offline", async ({ page, context }, info) => {
  test.setTimeout(160_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "golge-yari-golge", search: "Gölge ve yarı gölge" });
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const choices = page.locator(".answer-options .answer");

  for (let number = 1; number <= 8; number++) {
    const card = cards.get(number);
    if (card) {
      const stem = page.getByRole("figure", { name: card.figures.figure.title, exact: true });
      const drawing = stem.getByRole("img");
      await expect(drawing).toHaveAccessibleDescription(card.figures.figure.alt);
      await expect(drawing).not.toHaveAccessibleDescription(new RegExp(`(?<![0-9,])${card.result}`, "iu"));
      const result = page.getByRole("figure", { name: card.figures.stepFigures[2].title, exact: true });
      const hint = page.getByRole("figure", { name: card.figures.hintFigure.title, exact: true });
      await expect(hint).toHaveCount(0);
      await expect(result).toHaveCount(0);
      await drawing.screenshot({ path: info.outputPath(`golge-soru-${number}.png`) });
      const labelsOutside = await drawing.evaluate(svg => {
        const frame = svg.getBoundingClientRect();
        return Array.from(svg.querySelectorAll("text")).filter(label => {
          const box = label.getBoundingClientRect();
          return box.top < frame.top || box.left < frame.left || box.bottom > frame.bottom || box.right > frame.right;
        }).map(label => label.textContent);
      });
      expect(labelsOutside).toEqual([]);

      const before = await storage(page);
      await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
      await expect(hint).toBeVisible();
      await expect(result).toHaveCount(0);
      await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
      const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
      for (const level of [3, 4]) {
        await next.press("Enter");
        await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
        await expect(result).toHaveCount(0);
      }
      await next.press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
      await expect(result).toBeVisible();
      const resultText = result.getByRole("img");
      if (await resultText.count()) await expect(resultText).toHaveAccessibleDescription(new RegExp(`(?<![0-9,])${card.result}`, "iu"));
      else await expect(result).toContainText(card.result);
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      await expect(result).toBeVisible();
      expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(learning(before));
    }
    await choices.nth(card?.answer ?? 0).press("Enter");
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
    if (card) {
      await expect.poll(async () => (await storage(page)).draft?.responses.at(-1))
        .toMatchObject({ questionId: `golge-yari-golge-q${number}`, correct: true, assisted: true });
    }
    if (number < 8) await page.getByRole("button", { name: "Sonraki soru", exact: true }).press("Enter");
  }
});
