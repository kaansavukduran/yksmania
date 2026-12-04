import { expect, test } from "@playwright/test";
import { starlingQuestionBindings } from "../../src/learning/starlingQuestionFigures";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("shows both pressure directions without exposing the answer before assisted steps", async ({
  page,
  context,
}, info) => {
  await page.setViewportSize({ width: 320, height: 870 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=dolasim-damarlar-starling");
  await page
    .getByRole("button", { name: "Sorulara geç", exact: true })
    .press("Enter");

  const check = page.getByRole("button", {
    name: "Cevabı kontrol et",
    exact: true,
  });
  const next = page.getByRole("button", { name: "Sonraki soru", exact: true });
  const nextStep = page.getByRole("button", {
    name: "Sonraki adım",
    exact: true,
  });
  const options = page.locator(".answer-options .answer");
  const figure = (title: string) =>
    page.getByRole("figure", { name: title, exact: true });
  for (let index = 0; index < 3; index += 1) {
    await options.first().click();
    await check.press("Enter");
    await next.press("Enter");
  }

  for (const [index, { id, figures }] of starlingQuestionBindings.entries()) {
    const result = index === 0 ? "+15 mmHg" : "−10 mmHg";
    const stem = figure(figures.figure.title);
    const hint = figure(figures.hintFigure.title);
    const [inputs, operation, direction] = figures.stepFigures.map(
      ({ title }) => figure(title),
    );
    await expect(page.locator(".question-meta")).toContainText(
      `Soru ${index + 4}`,
    );
    await expect(stem.getByRole("img")).toHaveAccessibleDescription(
      figures.figure.alt,
    );
    await expect(stem).not.toContainText(result);
    await expect(hint).toHaveCount(0);
    await expect(direction).toHaveCount(0);
    const before = await storage(page);

    await page
      .getByRole("button", { name: "İpucu al", exact: true })
      .press("Enter");
    await expect
      .poll(async () => (await storage(page)).draft?.helpLevel)
      .toBe(1);
    await expect(
      hint.getByRole("row", { name: "Pc Dokuya doğru", exact: true }),
    ).toBeVisible();
    await expect(hint).not.toContainText(result);
    await expect(
      page.getByRole("complementary", { name: "İpucu", exact: true }),
    ).not.toContainText("Negatif farkın yön anlamını kullan");
    await expect(inputs).toHaveCount(0);
    await page
      .getByRole("button", { name: "Adım adım çözüm", exact: true })
      .press("Enter");
    await nextStep.press("Enter");
    await expect
      .poll(async () => (await storage(page)).draft?.helpLevel)
      .toBe(3);
    await expect(inputs.getByRole("img")).toBeVisible();
    await expect(direction).toHaveCount(0);
    await nextStep.press("Enter");
    await expect
      .poll(async () => (await storage(page)).draft?.helpLevel)
      .toBe(4);
    await expect(operation).toBeVisible();
    await expect(direction).toHaveCount(0);
    await nextStep.press("Enter");
    await expect
      .poll(async () => (await storage(page)).draft?.helpLevel)
      .toBe(5);
    await expect(direction.getByRole("img")).toHaveAccessibleDescription(
      figures.stepFigures[2].alt,
    );
    await expect(direction).toContainText(result);
    await direction.screenshot({
      path: info.outputPath(`net-yon-${index + 1}-320.png`),
    });
    await page.reload();
    await expect(direction).toBeVisible();
    expect(learning({ ...(await storage(page)), draft: before.draft })).toEqual(
      learning(before),
    );

    await options.nth(index + 3).click();
    await check.press("Enter");
    await expect
      .poll(async () => (await storage(page)).draft?.responses.at(-1))
      .toMatchObject({
        questionId: id,
        correct: true,
        assisted: true,
        visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
        solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
      });
    if (index === 0) await next.press("Enter");
  }
});
