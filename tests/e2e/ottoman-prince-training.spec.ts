import { expect, test } from "@playwright/test";
import { forge093HistoryLessons } from "../../src/learning/forge093History";
import { ottomanCentreQuestionFigures } from "../../src/learning/ottomanCentreQuestionFigures";
import { ottomanPrinceTrainingSource, ottomanPrinceTrainingTitle } from "../../src/learning/ottomanPrinceTraining";
import { expectWholeWords, learning, openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const lesson = "sultan-osmanli-merkez-teskilati";

test("compares palace and provincial education in both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson, search: "Sultan ve Osmanlı Merkez Teşkilatı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", `lesson?id=${lesson}`],
    [".cheat-section", "cheatsheets?topic=detail-237"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanPrinceTrainingTitle}"]`;
    const figure = page.locator(`${reader} ${selector}`);
    await expect(figure.getByRole("link", { name: "TDV İslâm Ansiklopedisi · Şehzade", exact: true }))
      .toHaveAttribute("href", ottomanPrinceTrainingSource);
    const choices = figure.getByRole("group", { name: "Ayrıntısını açmak için bir öğe seç", exact: true });
    for (const [name, detail] of [
      ["Saray", "okuma, yazma ve binicilik"],
      ["Sancak", "yerel idareyi uygulamada tanırdı"],
      ["Kafes", "yerel yönetim tecrübesini azalttı"],
    ]) {
      const button = choices.getByRole("button", { name, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator(".sf-pick-card")).toContainText(detail);
    }
    expect(await page.evaluate(svgLayoutAudit, { scope: `${reader} ${selector}`, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    const table = page.locator(reader).filter({ has: page.locator(selector) }).getByRole("table");
    await expect(table.getByRole("row", { name: /Sancak.*Lalayla yerel yönetim/ })).toBeVisible();
    await expectWholeWords(table);

    const example = page.locator(".worked-example").filter({ hasText: "Manisa’ya giden bir şehzadenin eğitimini oku" });
    await example.locator(":scope > summary").press("Enter");
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("yerel yönetim deneyimi eklerdi");
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("opens source figures only with the saved help of three existing questions", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto(`./#/lesson?id=${lesson}`);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");

  const questions = forge093HistoryLessons.find(({ id }) => id === lesson)!.questions;
  const table = (title: string) => page.getByRole("figure", { name: title, exact: true }).getByRole("table");
  const bindings = new Map<string, (typeof ottomanCentreQuestionFigures)[number]>(ottomanCentreQuestionFigures.map((binding) => [binding.id, binding]));

  for (const [index, question] of questions.slice(0, 7).entries()) {
    const binding = bindings.get(question.id);
    if (binding) {
      const { figure, hintFigure, stepFigures } = binding.figures;
      await expect(table(figure.title).getByRole("rowheader")).toHaveCount(figure.rows.length);
      await expectWholeWords(table(figure.title));
      await expect(table(hintFigure.title)).toHaveCount(0);
      await expect(table(stepFigures[2].title)).toHaveCount(0);
      await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
      await expect(table(hintFigure.title)).toBeVisible();
      await expectWholeWords(table(hintFigure.title));
      await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
      const advance = page.getByRole("button", { name: "Sonraki adım", exact: true });
      for (const [step, expected] of stepFigures.entries()) {
        await pressRecordedHelpStep(page, advance, step + 3);
        await expect(table(expected.title)).toBeVisible();
        await expectWholeWords(table(expected.title));
        if (question.id === "f93h-c3" && step === 1) {
          expect((await page.reload())?.fromServiceWorker()).toBe(true);
          await expect(table(expected.title)).toBeVisible();
          await expect(table(stepFigures[2].title)).toHaveCount(0);
        }
      }
    }
    await page.locator(".answer-options .answer").nth(question.answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await expect.poll(async () => (await storage(page)).draft?.responses[index]).toMatchObject({
      questionId: question.id,
      correct: true,
      assisted: Boolean(binding),
      ...(binding ? { visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/) } : {}),
    });
    if (index < 6) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }

  const saved = await storage(page);
  expect(saved.draft?.responses.filter(({ assisted }) => assisted).map(({ questionId }) => questionId))
    .toEqual(ottomanCentreQuestionFigures.map(({ id }) => id));
  expect(saved.sessions).toHaveLength(0);
  expect(saved.reviews).toHaveLength(0);
});
