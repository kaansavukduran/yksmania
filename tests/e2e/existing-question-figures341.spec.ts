import { expect, test } from "@playwright/test";
import { geometryFoundation031Lessons } from "../../src/learning/geometryFoundation031";
import { rightTriangleQuestionFigures } from "../../src/learning/rightTriangleQuestionFigures";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("the ten existing right triangle cards render their own figures and still save offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 880 });
  await prepare(page, true);
  await context.setOffline(true);
  const lesson = geometryFoundation031Lessons.find(({ id }) => id === "tyt-geo-dik-ucgen-031")!;
  await openCourse(page, { lesson: lesson.id, search: "Dik üçgen" });
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const issues = [];
  for (const [index, question] of lesson.questions.entries()) {
    const visuals = rightTriangleQuestionFigures[index - 1];
    const title = visuals?.figure.title ?? "ABC dik üçgeni";
    const figure = page.getByRole("figure", { name: title, exact: true });
    const image = figure.getByRole("img");
    await expect(image).toHaveAccessibleDescription(visuals?.figure.alt ?? /Dik açı A köşesinde/);
    await expect(image).toBeVisible();
    const report = await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${title}"]` });
    issues.push(...report.issues.map((issue) => ({ ...issue, card: index + 1 })));
    if (index === 1) {
      await image.screenshot({ path: info.outputPath("right-triangle-question.png") });
      await expect(image).toHaveText(/9 cm.*BC = \?.*15 cm/);
      await expect(figure).not.toContainText("12 cm");
      const before = await storage(page);
      await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
      await expect(page.getByRole("figure", { name: visuals.hintFigure.title, exact: true })).not.toContainText("12 cm");
      await expect(page.getByRole("figure", { name: visuals.hintFigure.title, exact: true }).getByRole("img")).not.toHaveAccessibleDescription(/12 cm/);
      await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
      const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
      for (const level of [3, 4, 5]) {
        await next.press("Enter");
        await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
      }
      const solved = page.getByRole("figure", { name: "Sonucu şekle yerleştir", exact: true });
      await expect(solved.getByRole("img")).toHaveAccessibleDescription("BC = 12 cm");
      expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(learning(before));
      await page.reload();
      await expect(solved.getByRole("img")).toBeVisible();
    }
    if (index === 2) {
      const choices = page.locator(".answer-option-figure");
      await expect(choices).toHaveCount(5);
      await expect(choices.nth(2).getByRole("img")).toHaveAccessibleDescription(/8, 15 ve 17 santimetre/);
    }
    const chosen = question.answer;
    await page.locator(".answer-options .answer").nth(chosen).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    if (index < 9) await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const answers = (await storage(page)).sessions.at(-1)!.responses;
  expect(answers).toHaveLength(10);
  expect(answers[1]).toMatchObject({ questionId: lesson.questions[1].id, correct: true, assisted: true });
  for (const answer of answers) expect(answer.visibleFigureRevision).toMatch(/^[a-f0-9]{14}$/);
  expect(issues).toEqual([]);
});

const question = {
    lesson: "mol", search: "Mol kavramı", prompt: "Molar kütlesi 18 g/mol",
    stem: "Su örneğinin verilenleri", hint: "Kütle ve molar kütleyi ilişkilendir",
    solution: "Gramları sadeleştir", solutionKind: "math", answer: /2 mol/,
    given: /18 g\/mol/, checkLevel: 4,
  } as const;

test("mol kütlesi tablosu sayısal sonucu yalnız çözümde açar", async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 880 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=mol");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  await expect(page.locator(".question-prompt")).toContainText(question.prompt);
  const stem = page.getByRole("figure", { name: question.stem, exact: true });
  const hint = page.getByRole("figure", { name: question.hint, exact: true });
  const solved = page.getByRole("figure", { name: question.solution, exact: true });
  await expect(stem).toContainText(question.given);
  await expect(stem).not.toContainText(question.answer);
  await expect(hint).toHaveCount(0);
  await expect(solved).toHaveCount(0);
  await stem.screenshot({ path: info.outputPath(`${question.lesson}-stem.png`) });
  const before = await storage(page);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(hint).toBeVisible();
  await expect(hint).not.toContainText(question.answer);
  await expect(solved).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
  for (let level = 3; level <= question.checkLevel; level++) {
    await page.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
  }
  const calculation = solved.getByRole(question.solutionKind);
  await expect(calculation).toHaveAccessibleName(/eşittir 2 mol/);
  await expect(solved).toContainText(question.answer);
  expect(await calculation.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(learning(before));
  await page.reload();
  await expect(solved.getByRole(question.solutionKind)).toBeVisible();
  await solved.screenshot({ path: info.outputPath(`${question.lesson}-solution.png`) });
});
