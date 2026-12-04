import { expect, test } from "@playwright/test";
import { wavePositionQuestionFigures, waveTimeQuestionFigures } from "../../src/learning/waveAxisQuestionFigures";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

for (const data of [
  { index: 3, figures: wavePositionQuestionFigures, axis: "Konum x (m)", given: ["0,3", "1,1"], answer: 0, result: "0,8 m" },
  { index: 10, figures: waveTimeQuestionFigures, axis: "Zaman t (s)", given: ["0,7", "1,2"], answer: 4, result: "2 Hz" },
]) {
  test(`separates ${data.axis} problem data from help and persists revealed steps offline`, async ({ page, context }, info) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 320, height: 870 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await context.setOffline(true);
    await openCourse(page, { lesson: "dalgalara-giris", search: "Dalgalara giriş" });
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
    for (let number = 1; number < data.index; number++) {
      await page.locator(".answer-options .answer").first().press("Enter");
      await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
      await page.getByRole("button", { name: "Sonraki soru", exact: true }).press("Enter");
    }
    const stem = page.getByRole("figure", { name: data.figures.figure.title, exact: true });
    const chart = stem.getByRole("img");
    await expect(chart.getByText(data.axis, { exact: true })).toBeVisible();
    for (const tick of data.given) await expect(chart.getByText(tick, { exact: true })).toBeVisible();
    await expect(chart).toHaveAccessibleDescription(data.figures.figure.alt);
    await expect(chart).not.toHaveAccessibleDescription(new RegExp(data.result));
    await chart.screenshot({ path: info.outputPath("verilen-grafik-320.png") });
    const layout = await chart.evaluate((svg) => {
      const frame = svg.getBoundingClientRect();
      const labels = [...svg.querySelectorAll("text")].map((label) => ({
        text: label.textContent,
        box: label.getBoundingClientRect(),
      }));
      return {
        count: labels.length,
        clipped: labels.filter(({ box }) =>
          box.top < frame.top || box.left < frame.left || box.bottom > frame.bottom || box.right > frame.right
        ).map(({ text, box }) => ({ text, top: box.top - frame.top, left: box.left - frame.left, bottom: frame.bottom - box.bottom, right: frame.right - box.right })),
        overlaps: labels.flatMap(({ text, box }, index) =>
          labels.slice(index + 1).filter(({ box: other }) =>
            box.bottom > other.top && other.bottom > box.top && box.right > other.left && other.right > box.left
          ).map(({ text: other }) => [text, other])
        ),
      };
    });
    expect(layout).toEqual({ count: 4, clipped: [], overlaps: [] });
    const hint = page.getByRole("figure", { name: data.figures.hintFigure.title, exact: true });
    const result = page.getByRole("figure", { name: data.figures.stepFigures[2].title, exact: true });
    await expect(hint).toHaveCount(0);
    await expect(result).toHaveCount(0);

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
    await expect(result).toContainText(data.result);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(result).toContainText(data.result);
    expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(learning(before));

    await page.locator(".answer-options .answer").nth(data.answer).press("Enter");
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.responses.at(-1))
      .toMatchObject({ questionId: `dalgalara-giris-q${data.index}`, correct: true, assisted: true });
  });
}
