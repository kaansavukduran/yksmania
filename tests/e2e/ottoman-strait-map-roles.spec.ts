import { expect, test } from "@playwright/test";
import { ottomanStraitMapFigures, ottomanStraitMapQuestion, ottomanStraitSectionTitle, ottomanStraitWorkedExample } from "../../src/learning/ottomanStraitMap";
import { ottomanQuestions } from "../../src/learning/narratives/ottoman";
import { captureStudyDiagram, learning, openCourse, prepare, pressRecordedHelpStep, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("opens the map and worked example in both readers without advancing learning", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  for (const [surface, route] of [
    [".guide-section", "lesson?id=osmanli-kurulus-siyaseti"],
    [".cheat-section", "cheatsheets?topic=detail-233"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const scope = `${surface} figure[data-section-figure="${ottomanStraitSectionTitle}"]`;
    const figure = page.locator(scope);
    const image = figure.getByRole("img");
    await expect(figure.getByRole("listitem").filter({ hasText: "Bursa, İznik ve İzmit" })).toBeVisible();
    await expect(image.getByText("Çimpe 1353", { exact: true })).toHaveCount(0);
    await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(image.getByText("Çimpe 1353", { exact: true })).toBeVisible();
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    if (surface === ".guide-section") await captureStudyDiagram(page, image, info.outputPath("marmara-anlatim.png"));

    const example = page.locator(".worked-example").filter({ hasText: ottomanStraitWorkedExample.title });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${ottomanStraitSectionTitle}"]`);
    await expect(solution).not.toBeVisible();
    if (surface === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByText("Çimpe 1353", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("restores the source-matched map help and saves an assisted response offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  await context.setOffline(true);
  await openCourse(page, { lesson: "osmanli-kurulus-siyaseti", search: "Osmanlı siyaseti" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const questions = ottomanQuestions["osmanli-kurulus-siyaseti"];
  const index = questions.findIndex(({ id }) => id === ottomanStraitMapQuestion.id);
  expect(index).toBeGreaterThanOrEqual(0);
  for (const { answer } of questions.slice(0, index)) {
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  const titleFigure = (name: string) => page.getByRole("figure", { name, exact: true });
  const stem = titleFigure(ottomanStraitMapFigures.figure.title);
  const hint = titleFigure(ottomanStraitMapFigures.hintFigure.title);
  const steps = ottomanStraitMapFigures.stepFigures.map(({ title }) => titleFigure(title));
  await expect(stem.getByRole("img")).toHaveAccessibleDescription(/Bursa 1326.*Çimpe 1353/);
  await expect(stem.getByText("Çimpe 1353", { exact: true })).toBeVisible();
  await stem.getByRole("img").screenshot({ path: info.outputPath("marmara-kok.png") });
  const scope = ".source-question-figure";
  expect(await page.evaluate(svgLayoutAudit, { scope })).toMatchObject({ issues: [] });
  await expect(hint).toHaveCount(0);
  await expect(steps[0]).toHaveCount(0);

  await pressRecordedHelpStep(page, page.getByRole("button", { name: "İpucu al", exact: true }), 1);
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/iki kıyısı belirgin/);
  await expect(steps[0]).toHaveCount(0);
  await pressRecordedHelpStep(page, page.getByRole("button", { name: "Adım adım çözüm", exact: true }), 2);
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  await pressRecordedHelpStep(page, next, 3);
  await expect(steps[0].getByText("Çimpe 1353", { exact: true })).toHaveCount(0);
  await expect(steps[1]).toHaveCount(0);
  await pressRecordedHelpStep(page, next, 4);
  await expect(steps[1].getByText("Çimpe 1353", { exact: true })).toBeVisible();
  expect(await page.evaluate(svgLayoutAudit, { scope })).toMatchObject({ issues: [] });
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(steps[1].getByRole("img")).toBeVisible();
  for (const [offset, { answer }] of questions.slice(index).entries()) {
    if (offset) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    await page.locator(".answer-options .answer").nth(answer).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const responses = (await storage(page)).sessions.at(-1)!.responses;
  expect(responses.map(({ questionId }) => questionId)).toEqual(questions.map(({ id }) => id));
  const response = responses[index];
  expect(response).toMatchObject({ questionId: ottomanStraitMapQuestion.id, correct: true, assisted: true });
  expect(response.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
  expect(response.solutionFigureRevision).toMatch(/^[a-f0-9]{14}$/);
});
