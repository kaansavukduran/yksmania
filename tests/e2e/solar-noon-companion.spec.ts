import { expect, test } from "@playwright/test";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

async function labelLayoutIssues(svg: import("@playwright/test").Locator) {
  return svg.evaluate(element => {
    const box = (element as SVGSVGElement).viewBox.baseVal;
    const labels = Array.from(element.querySelectorAll("text"), label => ({ box: label.getBBox(), text: label.textContent }));
    return labels.flatMap(({ box: a, text }, index) => {
      const issues: string[] = [];
      if (a.x < box.x || a.y < box.y || a.x + a.width > box.x + box.width || a.y + a.height > box.y + box.height) {
        issues.push(`${text} çizimi aşıyor`);
      }
      for (const other of labels.slice(index + 1)) {
        const b = other.box;
        if (a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y) {
          issues.push(`${text} ile ${other.text} kesişiyor`);
        }
      }
      return issues;
    });
  });
}

test("iki öğle kartı verilenleri gösterir ve çözüm görselleri yardım kaydından sonra açılır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=dunya-sekli-hareket");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).press("Enter");
  const panel = page.locator(".question-panel");
  const check = panel.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const nextQuestion = panel.getByRole("button", { name: "Sonraki soru", exact: true });
  await panel.locator(".answer-options .answer").getByText("31,5°", { exact: true }).click();
  await check.press("Enter");
  await nextQuestion.press("Enter");

  for (const [index, scenario] of [
    {
      stem: "Kuzey yarım kürede iki enlem", hint: "Önce verilen açıları sırala",
      later: "Kuzeye bakarken 76,5° yükseklik", expected: /\+76,5° ve kuzey yönünde/,
      answer: "Kuzeyde, 76,5°", id: "f020-geo-dunya-sekli-hareket-2", steps: 4,
    },
    {
      stem: "Yerel öğlede verilen iki enlem", hint: "Yükseklik açısında sıfır neresi?",
      later: "Güneş ufkun 3,5° altında", expected: /−3,5°/,
      answer: "Güneş ufuk altındadır; görünür öğle gölgesi hesaplanmaz.", id: "f020-geo-dunya-sekli-hareket-3", steps: 3,
    },
  ].entries()) {
    const given = panel.getByRole("figure", { name: scenario.stem, exact: true });
    const hint = panel.getByRole("figure", { name: scenario.hint, exact: true });
    const answerFigure = panel.getByRole("figure", { name: scenario.later, exact: true });
    await expect(given.getByRole("img")).toBeVisible();
    expect(await labelLayoutIssues(given.getByRole("img"))).toEqual([]);
    await expect(given.getByRole("img")).not.toHaveAccessibleDescription(scenario.expected);
    await expect(hint).toHaveCount(0);
    await expect(answerFigure).toHaveCount(0);

    const before = learning(await storage(page));
    await panel.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
    await expect(hint.getByRole("table")).toBeVisible();
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
    await expect(answerFigure).toHaveCount(0);
    await panel.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
    const nextStep = panel.getByRole("button", { name: "Sonraki adım", exact: true });
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(2);
    for (let step = 0; step < scenario.steps; step++) {
      await nextStep.press("Enter");
      await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step + 3);
    }
    const result = answerFigure.getByRole("img");
    await expect(result).toHaveAccessibleDescription(scenario.expected);
    expect(await labelLayoutIssues(result)).toEqual([]);
    await captureStudyDiagram(page, result, info.outputPath(`oglen-${index}.png`));
    const afterHelp = learning(await storage(page));
    expect({ ...afterHelp, draft: before.draft }).toEqual(before);
    expect(afterHelp.draft?.helpLevel).toBe(scenario.steps + 2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(given).toBeVisible();
    expect(learning(await storage(page))).toEqual(afterHelp);
    await panel.locator(".answer-options .answer").getByText(scenario.answer, { exact: true }).click();
    await check.press("Enter");
    await expect.poll(async () => (await storage(page)).draft?.responses.at(-1)).toMatchObject({
      questionId: scenario.id, assisted: true, correct: true,
      visibleFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
      solutionFigureRevision: expect.stringMatching(/^[a-f0-9]{14}$/),
    });
    if (index === 0) await nextQuestion.press("Enter");
  }
});
