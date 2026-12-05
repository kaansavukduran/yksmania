import { expect, test } from "@playwright/test";
import { barFieldDirectionQuestion, compassDirectionQuestion } from "../../src/learning/magnetDirectionQuestionFigures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("alan çizgisinin yönünü ve pusula ucunu yalnız çözüm açılınca gösterir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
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
  for (const key of ["İtme", "Her biri N ve S", "Cismin kalıcı mıknatıs olması"]) {
    await answer(key).click();
    await check.press("Enter");
    await nextQuestion.press("Enter");
  }

  for (const [index, scenario] of [
    {
      id: barFieldDirectionQuestion, stem: "Çubuk mıknatısın içi ve dışı", hint: "Çizginin iki parçasını izle",
      solution: "Alan çizgisini içeride kapat", key: /N\s*→\s*S ve S\s*→\s*N/,
      solutionText: /Dışarıda N’den S’ye giden çizgi içeride S’den N’ye/,
    },
    {
      id: compassDirectionQuestion, stem: "P noktasındaki verilen B vektörü", hint: "Pusulanın bulunduğu yerde ne verilmiş?",
      solution: "N ucu yerel B yönüne döner", key: "Sağa", solutionText: /N ucu sağa ve S ucu sola/,
    },
  ].entries()) {
    const stem = panel.getByRole("figure", { name: scenario.stem, exact: true });
    const solution = panel.getByRole("figure", { name: scenario.solution, exact: true });
    await expect(stem.getByRole("img")).toBeVisible();
    await expect(solution).toHaveCount(0);
    const before = learning(await storage(page));
    await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
    await expect(panel.getByRole("figure", { name: scenario.hint, exact: true }).getByRole("table")).toBeVisible();
    await expect(solution).toHaveCount(0);
    await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
    for (const level of [3, 4]) {
      await panel.getByRole("button", { name: "Sonraki adım", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(level);
    }
    const shown = solution.getByRole("img");
    await expect(shown).toHaveAccessibleDescription(scenario.solutionText);
    await captureStudyDiagram(page, shown, info.outputPath(`yon-sorusu-${index}.png`));
    const helped = learning(await storage(page));
    expect({ ...helped, draft: before.draft }).toEqual(before);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(shown).toBeVisible();
    expect(learning(await storage(page))).toEqual(helped);
    await answer(scenario.key).click();
    await check.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
      questionId: scenario.id, assisted: true, correct: true,
      visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
      solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    });
    if (index === 0) await nextQuestion.press("Enter");
  }
});
