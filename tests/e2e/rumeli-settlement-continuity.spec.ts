import { expect, test } from "@playwright/test";
import { ottomanQuestions } from "../../src/learning/narratives/ottoman";
import { banyaBashiTitle, rumeliContinuityFigures, rumeliContinuityQuestion, rumeliContinuityTitle } from "../../src/learning/rumeliSettlementContinuity";
import { learning, openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

test("opens the archival photo and checks the inference across three dates offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  const imageName = `${banyaBashiTitle}: görseli büyüt`;
  for (const [reader, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const source = page.locator(reader).filter({ has: page.getByRole("button", { name: imageName, exact: true }) });
    const open = source.getByRole("button", { name: imageName, exact: true });
    await open.scrollIntoViewIfNeeded();
    await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => [image.naturalWidth, image.naturalHeight])).toEqual([960, 724]);
    await expect(source.getByRole("link", { name: "CC0 1.0", exact: true })).toBeVisible();
    await open.press("Enter");
    await expect(page.getByRole("dialog", { name: banyaBashiTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
    const evidence = page.locator(reader).filter({ has: page.getByText(rumeliContinuityTitle, { exact: true }) });
    await expect(evidence.getByRole("table").getByRole("rowheader", { name: "1566–1567", exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);

  await openCourse(page, { lesson: "osmanli-kurulus-siyaseti", search: "Osmanlı siyaseti" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const questions = ottomanQuestions["osmanli-kurulus-siyaseti"];
  const index = questions.findIndex(({ id }) => id === rumeliContinuityQuestion.id);
  expect(index).toBe(questions.length - 1);
  for (const { answer } of questions.slice(0, index)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const given = page.getByRole("group", { name: rumeliContinuityFigures.figure.title, exact: true });
  const photo = given.getByRole("button", { name: imageName, exact: true });
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.getByRole("img").evaluate((image: HTMLImageElement) => [image.naturalWidth, image.naturalHeight])).toEqual([960, 724]);
  await photo.screenshot({ path: info.outputPath("banyabasi-question-320.png") });
  expect((await storage(page)).draft?.helpLevel ?? 0).toBe(0);
  await expect(given.getByRole("rowheader", { name: "1402 sonrası", exact: true })).toBeVisible();
  const hint = page.getByRole("figure", { name: rumeliContinuityFigures.hintFigure.title, exact: true });
  const result = page.getByRole("figure", { name: rumeliContinuityFigures.stepFigures[2].title, exact: true });
  await expect(hint).toHaveCount(0);
  await expect(result).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("rowheader", { name: "Tarih", exact: true })).toBeVisible();
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const level of [3, 4, 5]) await pressRecordedHelpStep(page, next, level);
  await expect(result.getByRole("cell", { name: "1566–1567", exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(result).toBeVisible();
  await page.locator(".answer-options .answer").nth(rumeliContinuityQuestion.answer).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const response = (await storage(page)).sessions.at(-1)!.responses.find(({ questionId }) => questionId === rumeliContinuityQuestion.id);
  expect(response).toMatchObject({ correct: true, assisted: true });
  expect(response?.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
});
