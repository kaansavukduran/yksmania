import { expect, test, type Locator } from "@playwright/test";
import { portEvidenceFigures, portEvidenceQuestion, portPhotos } from "../../src/learning/ottomanPortEvidence";
import { fleetAndArmyFigures, fleetAndArmyQuestion, fleetAndArmyImages } from "../../src/learning/ottomanFleetAndArmyEvidence";
import { worldPowerOttomanLesson } from "../../src/learning/worldPowerOttoman";
import { expectWholeWords, learning, openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";

const illustratedQuestions = [
  {
    name: "reads real coastal and river images with credits in both readers and in saved question help",
    question: portEvidenceQuestion,
    figures: portEvidenceFigures,
    photos: portPhotos,
    exampleTitle: "Fotoğrafın gösterdiği ile tarihten öğrendiğini ayır",
    hintRow: "Zaman",
    solutionRow: "16. yüzyıl",
    screenshot: "lagun-ve-tuna-320.png",
  },
  {
    name: "compares the Armada and army paintings with licensed images in both readers and saved help",
    question: fleetAndArmyQuestion,
    figures: fleetAndArmyFigures,
    photos: fleetAndArmyImages,
    exampleTitle: "Bir rota için taşıma ve ikmal koşullarını yaz",
    hintRow: "Sınır",
    solutionRow: "Kanıt",
    screenshot: "deniz-ve-kara-320.png",
  },
] as const;

for (const { name, photos, question, figures, exampleTitle, hintRow, solutionRow, screenshot } of illustratedQuestions) {
  test(name, async ({ page, context }, info) => {
    test.setTimeout(100_000);
    await page.setViewportSize({ width: 320, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await prepare(page, true);
    await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
    const before = learning(await storage(page));
    await context.setOffline(true);

    const expectPhoto = async (scope: Locator, photo: (typeof photos)[number]) => {
      const open = scope.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true });
      const image = open.getByRole("img");
      await open.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => [
        element.naturalWidth, element.naturalHeight,
      ])).toEqual([photo.figure.width, photo.figure.height]);
      await expect(image).toHaveAttribute("alt", photo.figure.alt);
      const credit = scope.getByRole("link", { name: photo.credit, exact: true });
      await expect(credit).toHaveAttribute("href", photo.url);
      const licence = credit.locator("xpath=following-sibling::a[1]");
      await expect(licence).toHaveText(photo.licence.label);
      await expect(licence).toHaveAttribute("href", photo.licence.url);
      return open;
    };

    for (const [reader, route] of [
      [".guide-section", "lesson?id=dunya-gucu-osmanli"],
      [".cheat-section", "cheatsheets?topic=detail-236"],
    ]) {
      await page.goto(`./#/${route}`);
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      for (const photo of photos) {
        const open = page.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true });
        const section = page.locator(reader).filter({ has: open });
        await expectPhoto(section, photo);
        await open.press("Enter");
        await expect(page.getByRole("dialog", { name: photo.figure.title, exact: true }).getByRole("img")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(open).toBeFocused();
      }
      const example = page.locator(".worked-example").filter({ hasText: exampleTitle });
      await example.locator(":scope > summary").press("Enter");
      if (reader === ".cheat-section") {
        await example.locator(".cheat-solution summary").press("Enter");
      } else {
        await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      }
      for (const photo of photos) await expectPhoto(example, photo);
    }
    expect(learning(await storage(page))).toEqual(before);

    await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
    await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
    const questions = worldPowerOttomanLesson.questions;
    const index = questions.findIndex(({ id }) => id === question.id);
    expect(index).toBeGreaterThanOrEqual(0);
    for (const { answer } of questions.slice(0, index)) {
      await page.locator(".answer-options .answer").nth(answer).click();
      await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
      await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    }

    const given = page.getByRole("group", { name: figures.figure.title, exact: true });
    for (const photo of photos) await expectPhoto(given, photo);
    await given.screenshot({ path: info.outputPath(screenshot) });
    const hint = page.getByRole("figure", { name: figures.hintFigure.title, exact: true });
    const solutionDrawing = page.getByRole("figure", { name: figures.stepFigures[2].title, exact: true });
    await expect(hint).toHaveCount(0);
    await expect(solutionDrawing).toHaveCount(0);
    await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
    await expect(hint.getByRole("table").getByRole("rowheader", { name: hintRow, exact: true })).toBeVisible();
    await expectWholeWords(hint.getByRole("table"));
    await expect(solutionDrawing).toHaveCount(0);
    await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
    const solution = page.getByRole("region", { name: "Adım adım çözüm", exact: true });
    const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
    for (const [i, photo] of photos.entries()) {
      await pressRecordedHelpStep(page, next, i + 3);
      await expectPhoto(solution, photo);
    }
    await pressRecordedHelpStep(page, next, 5);
    await expect(solutionDrawing).toBeVisible();
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(solutionDrawing.getByRole("rowheader", { name: solutionRow, exact: true })).toBeVisible();
    for (const [offset, { answer }] of questions.slice(index).entries()) {
      if (offset) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
      await page.locator(".answer-options .answer").nth(answer).click();
      await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    }
    await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
    await expect(page.locator(".result-page")).toBeVisible();
    const response = (await storage(page)).sessions.at(-1)?.responses.find(({ questionId }) => questionId === question.id);
    expect(response).toMatchObject({
      correct: true, assisted: true, visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
      solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    });
    await page.goto("./#/mistakes");
    const review = page.locator(".mistake-card").filter({ has: page.getByRole("heading", { name: question.prompt.tr, exact: true }) });
    const reviewGiven = review.getByRole("group", { name: figures.figure.title, exact: true });
    for (const photo of photos) await expectPhoto(reviewGiven, photo);
    await review.locator("details > summary").first().press("Enter");
    const drawings = review.getByRole("list", { name: "Çözüm çizimleri", exact: true });
    for (const photo of photos) await expectPhoto(drawings, photo);
  });
}
