import { expect, test } from "@playwright/test";
import { straightWireDirectionQuestion, straightWireRatioQuestion, straightWireStrengthQuestion } from "../../src/learning/straightWireQuestionFigures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("akımlı tel sorularında yön, uzaklık birimi ve iki değişken ayrı aşamalarda açılır", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=miknatislar-ve-manyetik-alan");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const panel = page.locator(".question-panel");
  const answer = (text: string | RegExp) => panel.locator(".answer-options .answer").getByText(text, { exact: typeof text === "string" });
  const check = panel.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const nextQuestion = panel.getByRole("button", { name: "Sonraki soru", exact: true });
  for (const key of ["İtme", "Her biri N ve S", "Cismin kalıcı mıknatıs olması", /N\s*→\s*S ve S\s*→\s*N/, "Sağa"]) {
    await answer(key).click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }

  const scenarios = [
    { id: straightWireDirectionQuestion, stem: "Sayfadan dışarı akım ve sağdaki P", hint: "Başparmağı verilen akıma çevir", last: "Çemberin sağında yukarı teğet", result: "B", role: "figure", answer: "Yukarı" },
    { id: straightWireStrengthQuestion, stem: "6 A ve tele dik 3 cm", hint: "Uzaklığı doğru birime yaz", last: "Tesla değerini mikroteslaya çevir", result: "40 μT", role: "figure", answer: "40" },
    { id: straightWireRatioQuestion, stem: "Aynı tel için önceki ve yeni verilenler", hint: "İki değişimi birlikte izle", last: "İki çarpan birlikte", result: "4", role: "group", answer: "4" },
  ] as const;
  for (const [index, scenario] of scenarios.entries()) {
    const stem = panel.getByRole(scenario.role, { name: scenario.stem, exact: true });
    const finalFigure = panel.getByRole("figure", { name: scenario.last, exact: true });
    await expect(stem.getByRole("img")).toHaveCount(scenario.role === "group" ? 2 : 1);
    await expect(finalFigure).toHaveCount(0);
    const before = learning(await storage(page));
    await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
    await expect(panel.getByRole("figure", { name: scenario.hint, exact: true }).getByRole("table")).toBeVisible();
    await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
    for (const level of [3, 4, 5]) {
      await expect(finalFigure).toHaveCount(0);
      await panel.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
    }
    await expect(finalFigure.getByText(scenario.result, { exact: true })).toBeVisible();
    if (index === 0) await captureStudyDiagram(page, finalFigure.getByRole("img"), info.outputPath("tel-sag-teget.png"));
    const helped = learning(await storage(page));
    expect({ ...helped, draft: before.draft }).toEqual(before);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(finalFigure).toBeVisible();
    expect(learning(await storage(page))).toEqual(helped);
    await answer(scenario.answer).click();
    await check.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
      questionId: scenario.id, assisted: true, correct: true,
      visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
      solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    });
    if (index < scenarios.length - 1) await nextQuestion.press("Enter");
  }
});
