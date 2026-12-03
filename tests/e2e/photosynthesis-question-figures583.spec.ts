import { expect, test } from "@playwright/test";
import { nitrogenQuestionFigures, nitrogenQuestionId, phaseQuestionFigures, phaseQuestionId } from "../../src/learning/photosynthesisQuestionFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("shows two existing AYT biology question diagrams with durable, staged help offline", async ({ page, context }, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 880 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=ayt-fotosentez-tepkimeler");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const figuresById = new Map<string, typeof phaseQuestionFigures | typeof nitrogenQuestionFigures>([
    [phaseQuestionId, phaseQuestionFigures],
    [nitrogenQuestionId, nitrogenQuestionFigures],
  ]);
  const figure = (title: string) => page.getByRole("figure", { name: title, exact: true });
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (let index = 0; index < 10; index++) {
    const id = index === 8 ? phaseQuestionId : index === 9 ? nitrogenQuestionId : undefined;
    const figures = id ? figuresById.get(id) : undefined;
    if (figures) {
      const stem = figure(figures.figure.title);
      const hint = figure(figures.hintFigure.title);
      const final = figure(figures.stepFigures[2].title);
      await expect(stem.getByRole("img")).toHaveAccessibleDescription(figures.figure.alt);
      await expect(hint).toHaveCount(0);
      await expect(final).toHaveCount(0);
      expect(await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${figures.figure.title}"]` })).toMatchObject({ issues: [] });
      await stem.screenshot({ path: info.outputPath(`photosynthesis-${index + 1}-stem.png`) });

      const before = await storage(page);
      await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
      await expect(hint).toBeVisible();
      if (id === phaseQuestionId) {
        await expect(page.getByRole("complementary", { name: "İpucu" })).not.toContainText(/ATP|NADPH/);
        expect(await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${figures.hintFigure.title}"]` })).toMatchObject({ issues: [] });
      }
      await expect(final).toHaveCount(0);
      for (const { title } of figures.stepFigures) await expect(figure(title)).toHaveCount(0);
      await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
      await expect(figure(figures.stepFigures[0].title)).toHaveCount(0);
      await next.press("Enter");
      for (let step = 0; step < figures.stepFigures.length; step++) {
        await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step + 3);
        await expect(figure(figures.stepFigures[step].title)).toBeVisible();
        if (step < figures.stepFigures.length - 1) {
          await expect(final).toHaveCount(0);
          await next.press("Enter");
        }
      }
      await expect(final.getByRole("table")).toBeVisible();
      if (id === phaseQuestionId) {
        expect(await page.evaluate(svgLayoutAudit, { scope: `figure[aria-label="${figures.stepFigures[1].title}"]` })).toMatchObject({ issues: [] });
      }
      const saved = await storage(page);
      expect(learning({ ...saved, draft: before.draft })).toEqual(learning(before));
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      await expect(final).toBeVisible();
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
    }
    const option = index === 8 ? 1 : index === 9 ? 4 : 0;
    await page.locator(".answer-options .answer").nth(option).click();
    await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
    if (index < 9) {
      await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
    }
  }
  await page.getByRole("button", { name: "Çalışmayı kaydet", exact: true }).click();
  await expect(page.locator(".result-page")).toBeVisible();
  const responses = (await storage(page)).sessions.at(-1)?.responses ?? [];
  for (const id of figuresById.keys()) {
    const response = responses.find(({ questionId }) => questionId === id);
    expect(response).toMatchObject({ correct: true, assisted: true, visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/) });
  }
});
