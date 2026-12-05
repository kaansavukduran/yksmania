import { expect, test, type Locator } from "@playwright/test";
import { portEvidenceFigures, portEvidenceQuestion, portPhotos } from "../../src/learning/ottomanPortEvidence";
import { worldPowerOttomanLesson } from "../../src/learning/worldPowerOttoman";
import { expectWholeWords, learning, openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

test("reads real coastal and river images with credits in both readers and in saved question help", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const expectPhoto = async (scope: Locator, photo: (typeof portPhotos)[number]) => {
    const open = scope.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true });
    const image = open.getByRole("img");
    await open.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => [
      element.naturalWidth, element.naturalHeight,
    ])).toEqual([photo.figure.width, photo.figure.height]);
    await expect(image).toHaveAttribute("alt", photo.figure.alt);
    await expect(scope.getByRole("link", { name: photo.credit, exact: true })).toHaveAttribute("href", photo.url);
    await expect(scope.getByRole("link", { name: photo.licence.label, exact: true })).toHaveAttribute("href", photo.licence.url);
    return open;
  };

  for (const [reader, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    for (const photo of portPhotos) {
      const open = page.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true });
      const section = page.locator(reader).filter({ has: open });
      await expectPhoto(section, photo);
      await open.press("Enter");
      await expect(page.getByRole("dialog", { name: photo.figure.title, exact: true }).getByRole("img")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const example = page.locator(".worked-example").filter({ hasText: "Fotoğrafın gösterdiği ile tarihten öğrendiğini ayır" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    for (const photo of portPhotos) await expectPhoto(example, photo);
  }
  expect(learning(await storage(page))).toEqual(before);

  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const questions = worldPowerOttomanLesson.questions;
  const index = questions.findIndex(({ id }) => id === portEvidenceQuestion.id);
  expect(index).toBeGreaterThanOrEqual(0);
  for (const { answer } of questions.slice(0, index)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const given = page.getByRole("group", { name: portEvidenceFigures.figure.title, exact: true });
  for (const photo of portPhotos) await expectPhoto(given, photo);
  await given.screenshot({ path: info.outputPath("lagun-ve-tuna-320.png") });
  const hint = page.getByRole("figure", { name: portEvidenceFigures.hintFigure.title, exact: true });
  const solutionDrawing = page.getByRole("figure", { name: portEvidenceFigures.stepFigures[2].title, exact: true });
  await expect(hint).toHaveCount(0);
  await expect(solutionDrawing).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("table").getByRole("rowheader", { name: "Zaman", exact: true })).toBeVisible();
  await expectWholeWords(hint.getByRole("table"));
  await expect(solutionDrawing).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const solution = page.getByRole("region", { name: "Adım adım çözüm", exact: true });
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const [i, photo] of portPhotos.entries()) {
    await pressRecordedHelpStep(page, next, i + 3);
    await expectPhoto(solution, photo);
  }
  await pressRecordedHelpStep(page, next, 5);
  await expect(solutionDrawing).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(solutionDrawing.getByRole("rowheader", { name: "16. yüzyıl", exact: true })).toBeVisible();
  for (const [offset, { answer }] of questions.slice(index).entries()) {
    if (offset) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const response = (await storage(page)).sessions.at(-1)?.responses.find(({ questionId }) => questionId === portEvidenceQuestion.id);
  expect(response).toMatchObject({
    correct: true, assisted: true, visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
  });
  await page.goto("./#/mistakes");
  const review = page.locator(".mistake-card").filter({ has: page.getByRole("heading", { name: portEvidenceQuestion.prompt.tr, exact: true }) });
  const reviewGiven = review.getByRole("group", { name: portEvidenceFigures.figure.title, exact: true });
  for (const photo of portPhotos) await expectPhoto(reviewGiven, photo);
  await review.locator("details > summary").first().press("Enter");
  const drawings = review.getByRole("list", { name: "Çözüm çizimleri", exact: true });
  for (const photo of portPhotos) await expectPhoto(drawings, photo);
});
