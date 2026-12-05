import { expect, test } from "@playwright/test";
import { facingPolesQuestion, unknownMagnetismQuestion } from "../../src/learning/magnetObservationsFigures";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("iki mevcut mıknatıs sorusunda verilen şekil ve aşamalı çözüm ayrı kaydedilir", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=miknatislar-ve-manyetik-alan");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const panel = page.locator(".question-panel");
  const answer = (text: string) => panel.locator(".answer-options .answer").getByText(text, { exact: true });
  const check = panel.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const nextQuestion = panel.getByRole("button", { name: "Sonraki soru", exact: true });

  for (const [index, scenario] of [
    { id: facingPolesQuestion, title: "Birbirine bakan iki N ucu", role: "figure", hint: "Aradaki boşluğa bakan uçları bul", solution: "Kuvvet okları iki ayrı mıknatıs üzerinde", key: "İtme" },
    { id: unknownMagnetismQuestion, title: "İki kutup karşısında aynı X gözlemi", role: "group", hint: "Gözlenen ile bilinmeyeni ayır", solution: "Her iki gözleme uyan mıknatıslanma modeli", key: "Cismin kalıcı mıknatıs olması" },
  ].entries()) {
    const stem = panel.getByRole(scenario.role as "figure" | "group", { name: scenario.title, exact: true });
    const hint = panel.getByRole("figure", { name: scenario.hint, exact: true });
    const solution = panel.getByRole(index === 0 ? "figure" : "group", { name: scenario.solution, exact: true });
    await expect(stem).toBeVisible();
    await expect(stem.getByRole("img")).toHaveCount(index + 1);
    await expect(solution).toHaveCount(0);
    const before = learning(await storage(page));
    await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
    await expect(hint).toBeVisible();
    await expect(solution).toHaveCount(0);
    await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
    const nextStep = panel.getByRole("button", { name: "Sonraki adım", exact: true });
    for (const step of [3, 4]) {
      await nextStep.press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
    }
    await expect(solution).toBeVisible();
    await captureStudyDiagram(page, solution.getByRole("img").first(), info.outputPath(`manyetik-soru-${index}.png`));
    const helped = learning(await storage(page));
    expect({ ...helped, draft: before.draft }).toEqual(before);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(solution).toBeVisible();
    expect(learning(await storage(page))).toEqual(helped);
    await answer(scenario.key).click();
    await check.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
      questionId: scenario.id, assisted: true, correct: true,
      visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
      solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    });
    if (index === 0) {
      await nextQuestion.press("Enter");
      await answer("Her biri N ve S").click();
      await check.press("Enter");
      await nextQuestion.press("Enter");
    }
  }
});
